import { getProducts, saveProducts } from './productStorage';

const CART_KEY = 'littlehd_cart';
const ORDER_KEY = 'littlehd_orders';

// Fake payment details for testing only.
export const demoCard = {
  name: 'Demo Customer',
  number: '4242424242424242',
  expiry: '12/30',
  cvv: '123'
};

function read(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(data)) {
      return data;
    }
  } catch {
    // Return an empty list if stored data cannot be read.
  }
  return [];
}

export function getCart() {
  return read(CART_KEY);
}

export function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function getOrders() {
  return read(ORDER_KEY);
}

export function saveOrders(orders) {
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}

// Check the current price and stock of each item.
export function currentCart(items, products = getProducts()) {
  const updatedCart = [];

  for (const item of items) {
    if (!item.productId) {
      updatedCart.push({ ...item, available: true });
    } else {
      const product = products.find(p => p.id === item.productId);
      if (!product || product.status !== 'Active') {
        updatedCart.push({ ...item, available: false });
      } else {
        updatedCart.push({
          ...item,
          name: product.name,
          price: product.price,
          category: product.category,
          image: product.images[0],
          stock: product.stock,
          available: item.qty <= product.stock
        });
      }
    }
  }
  return updatedCart;
}

export function addItem(item) {
  const cart = getCart();
  const existingItem = cart.find(p => p.id === item.id);
  const newItem = { ...item };

  if (existingItem) {
    newItem.qty += existingItem.qty;
  }

  if (!currentCart([newItem])[0].available) {
    throw new Error('Not enough stock or product unavailable.');
  }

  if (existingItem) {
    const index = cart.findIndex(p => p.id === item.id);
    cart[index] = newItem;
  } else {
    cart.push(newItem);
  }
  saveCart(cart);
}

export function totals(items) {
  let subtotal = 0;
  let shipping = 0;

  for (const item of items) {
    subtotal += item.price * item.qty;
  }
  if (items.length > 0) {
    shipping = 4;
  }
  subtotal = Math.round(subtotal * 100) / 100;
  const total = Math.round((subtotal + shipping) * 100) / 100;
  return { subtotal, shipping, total };
}

export function matchesDemoCard(card) {
  if (card.name.trim().toLowerCase() !== demoCard.name.toLowerCase()) {
    return false;
  }
  if (card.number.replace(/\s/g, '') !== demoCard.number) {
    return false;
  }
  return card.expiry.trim() === demoCard.expiry && card.cvv.trim() === demoCard.cvv;
}

export function checkout(email, card) {
  const role = sessionStorage.getItem('role');
  if (!email || sessionStorage.getItem('email') !== email ||
    (role !== 'admin' && role !== 'customer')) {
    throw new Error('Please log in first.');
  }
  if (!matchesDemoCard(card)) {
    throw new Error('Use the fake Visa details. No real cards are accepted.');
  }

  const products = getProducts();
  const cart = currentCart(getCart(), products);
  if (cart.length === 0) {
    throw new Error('Your cart is empty.');
  }

  for (const item of cart) {
    if (!item.available || !Number.isInteger(item.qty) || item.qty < 1) {
      throw new Error('Check the cart: a product is unavailable or out of stock.');
    }
  }

  // Reduce stock for products bought from the shop.
  const updatedProducts = products.map(product => ({ ...product }));
  for (const item of cart) {
    const product = updatedProducts.find(p => p.id === item.productId);
    if (product) {
      product.stock -= item.qty;
      if (product.stock < 0) {
        throw new Error('Not enough stock.');
      }
    }
  }

  const orderItems = cart.map(item => {
    const orderItem = {
      id: item.id,
      productId: item.productId,
      name: item.name,
      price: item.price,
      category: item.category,
      qty: item.qty
    };
    if (item.design) {
      orderItem.design = item.design;
      orderItem.image = item.image;
    }
    return orderItem;
  });

  const order = {
    id: 'ORD' + Date.now(),
    customer: email,
    email: email,
    date: new Date().toLocaleDateString('en-CA'),
    ...totals(cart),
    payment: 'Paid',
    demoPayment: true,
    status: 'Order Confirmed',
    tracking: '',
    items: orderItems
  };

  // Save the order, not the card details.
  const oldOrders = getOrders();
  try {
    saveProducts(updatedProducts);
    saveOrders([order, ...oldOrders]);
    saveCart([]);
  } catch {
    try {
      saveProducts(products);
      saveOrders(oldOrders);
    } catch {
      // Storage may be full or unavailable.
    }
    throw new Error('Unable to save order. Browser storage may be full.');
  }
  return order;
}
