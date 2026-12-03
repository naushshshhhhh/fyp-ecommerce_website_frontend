import React, { useState } from 'react';
import { getDemoUsers, saveDemoUsers } from '../services/demoUsers';
function UserPermissions() {
  const [users, setUsers] = useState(getDemoUsers);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [newRole, setNewRole] = useState('customer');
  const currentEmail = sessionStorage.getItem('email');
  const filtered = users.filter(u => `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase()) && (roleFilter === 'all' || u.role === roleFilter));
  function edit(user) {
    setSelected(user);
    setNewRole(user.role);
  }
  function updateRole(user, role) {
    if (user.email === currentEmail) {
      alert('You cannot change your own admin role.');
      return;
    }
    if (user.role === 'admin' && role === 'customer' && users.filter(u => u.role === 'admin').length <= 1) {
      alert('At least one admin is required.');
      return;
    }
    if (user.role === role) {
      setSelected(null);
      return;
    }
    if (!window.confirm(role === 'admin' ? `Grant admin access to ${user.name}?` : `Remove admin access from ${user.name}?`)) return;
    const updated = users.map(u => u.id === user.id ? { ...u, role } : u);
    saveDemoUsers(updated);
    setUsers(updated);
    setSelected(null);
  }
  return <>
    <h1>User Permissions</h1>
    <p className="admin-subtitle">Manage user roles and admin access.</p>
    <div className="admin-stats three">
      <div>Total Users<strong>{users.length}</strong></div>
      <div>Admins<strong>{users.filter(u => u.role === 'admin').length}</strong></div>
      <div>Customers<strong>{users.filter(u => u.role === 'customer').length}</strong></div>
    </div>
    <div className="admin-permissions-layout">
      <section className="admin-card">
        <div className="admin-card-title">
          <h2>Manage Roles</h2>
          <div className="admin-filters">
            <input placeholder="Search user..." aria-label="Search user" value={search} onChange={e => setSearch(e.target.value)} />
            <select aria-label="Filter roles" value={roleFilter} onChange={e => setRoleFilter(e.target.value)}>
              <option value="all">All Roles</option>
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Current Role</th>
                <th></th>
              </tr>
            </thead>
            <tbody>{filtered.map(u => <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <span className="admin-pill">{u.role === 'admin' ? 'Admin' : 'Customer'}</span>
              </td>
              <td>
                <div className="admin-actions">
                  <button className="admin-outline" disabled={u.email === currentEmail} onClick={() => edit(u)}>Edit</button>
                  {u.role === 'admin' && <button className="admin-button" disabled={u.email === currentEmail} onClick={() => updateRole(u, 'customer')}>Remove</button>}
                </div>
              </td>
            </tr>)}</tbody>
          </table>
        </div>
        {!filtered.length && <p className="admin-empty">No users found.</p>}
      </section>
      <section className="admin-card">
        <h2>Selected User</h2>
        {selected ? <div className="admin-selected-user">
          <div className="admin-user-avatar">{selected.name.charAt(0)}</div>
          <h3>{selected.name}</h3>
          <p>{selected.email}</p>
          <label>Role<select value={newRole} onChange={e => setNewRole(e.target.value)}>
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select></label>
          <button className="admin-button" onClick={() => updateRole(selected, newRole)}>Save Changes</button>
          <button className="admin-outline" onClick={() => setSelected(null)}>Cancel</button>
        </div> : <p className="admin-empty">Select Edit to change a user's role.</p>}
      </section>
    </div>
  </>;
}
export default UserPermissions;
