import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
const categories = ['Skimboards', 'Apparel', 'Supplies', 'Custom Board'];
const colors = ['#DD5471', '#0B2545', '#D9D9D9', '#000000'];
function SalesReport() {
  const { orders } = useOutletContext();
  const [range, setRange] = useState('All Time');
  const paid = orders.filter(o => {
    if (o.payment !== 'Paid') return false;
    if (range === 'All Time') return true;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - (range === 'Last 7 Days' ? 6 : 29));
    return o.date >= cutoff.toLocaleDateString('en-CA');
  });
  const items = paid.flatMap(o => o.items);
  const grouped = [];
  items.forEach(item => {
    const existing = grouped.find(p => p.name === item.name && p.category === item.category && p.price === item.price);
    if (existing) existing.qty += item.qty;
    else grouped.push({ ...item });
  });
  const total = items.reduce((sum, p) => sum + p.price * p.qty, 0);
  const sold = items.reduce((sum, p) => sum + p.qty, 0);
  const stats = categories.map((name, i) => ({ name, color: colors[i], qty: items.filter(p => p.category === name).reduce((sum, p) => sum + p.qty, 0), revenue: items.filter(p => p.category === name).reduce((sum, p) => sum + p.qty * p.price, 0) }));
  let start = 0;
  const segments = stats.map(c => {
    const end = start + (total ? c.revenue / total * 100 : 0);
    const part = `${c.color} ${start}% ${end}%`;
    start = end;
    return part;
  });
  const chart = total ? `conic-gradient(${segments.join(', ')})` : '#D9D9D9';
  function exportReport() {
    const rows = [['Product', 'Category', 'Quantity Sold', 'Unit Price', 'Revenue'], ...grouped.map(p => [p.name, p.category, p.qty, p.price.toFixed(2), (p.qty * p.price).toFixed(2)]), ['Total', '', sold, '', total.toFixed(2)]];
    const csv = rows.map(row => row.map(value => '"' + String(value).replace(/"/g, '""') + '"').join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'littlehd-sales-report.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <>
    <div className="admin-heading">
      <div>
        <h1>Sales Report</h1>
        <p className="admin-subtitle">Track sales performance and product trends.</p>
      </div>
      <div className="admin-filters">
        <select aria-label="Date range" value={range} onChange={e => setRange(e.target.value)}>{['All Time', 'Last 7 Days', 'Last 30 Days'].map(r => <option key={r}>{r}</option>)}</select>
        <button className="admin-button" onClick={exportReport}>Export Report</button>
      </div>
    </div>
    <div className="admin-stats three">
      <div>Total Sales<strong>${total.toFixed(2)}</strong></div>
      <div>Paid Orders<strong>{paid.length}</strong></div>
      <div>Products Sold<strong>{sold}</strong></div>
    </div>
    <section className="admin-card">
      <h2>Sales by Category</h2>
      <div className="admin-category-chart">
        <div className="admin-donut" style={{ background: chart }}>
          <div>
            <strong>${total.toFixed(2)}</strong>
            <span>Total Sales</span>
          </div>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Sold</th>
                <th>Sales</th>
                <th>Share</th>
              </tr>
            </thead>
            <tbody>{stats.map(c => <tr key={c.name}>
              <td>
                <span className="admin-legend" style={{ background: c.color }} />
                {c.name}
              </td>
              <td>{c.qty}</td>
              <td>${c.revenue.toFixed(2)}</td>
              <td>{total ? (c.revenue / total * 100).toFixed(1) : '0.0'}%</td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="admin-card">
      <h2>Sold Products ({sold})</h2>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Quantity Sold</th>
              <th>Unit Price</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>{grouped.map((p, i) => <tr key={i}>
            <td>{p.name}</td>
            <td>{p.category}</td>
            <td>{p.qty}</td>
            <td>${p.price.toFixed(2)}</td>
            <td>${(p.price * p.qty).toFixed(2)}</td>
          </tr>)}</tbody>
          <tfoot>
            <tr>
              <th>Total</th>
              <td></td>
              <th>{sold}</th>
              <td></td>
              <th>${total.toFixed(2)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
      {!sold && <p className="admin-empty">No sales yet.</p>}
    </section>
  </>;
}
export default SalesReport;
