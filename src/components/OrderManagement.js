import React, { useState } from 'react';
import './OrderManagement.css';
import { FaSearch, FaCheck, FaUndo } from 'react-icons/fa';

// Data pesanan dummy
const initialOrders = [
  {
    id: 'ORD-2024-001',
    customerName: 'Budi Santoso',
    package: 'Gold Package',
    date: '2024-03-15',
    status: 'Request',
    phone: '081234567890',
    email: 'budi@email.com'
  },
  {
    id: 'ORD-2024-002',
    customerName: 'Siti Nurhaliza',
    package: 'Platinum Package',
    date: '2024-03-14',
    status: 'Approved',
    phone: '081234567891',
    email: 'siti@email.com'
  },
  {
    id: 'ORD-2024-003',
    customerName: 'Ahmad Rizki',
    package: 'Silver Package',
    date: '2024-03-13',
    status: 'Request',
    phone: '081234567892',
    email: 'ahmad@email.com'
  },
  {
    id: 'ORD-2024-004',
    customerName: 'Dewi Lestari',
    package: 'Diamond Package',
    date: '2024-03-12',
    status: 'Approved',
    phone: '081234567893',
    email: 'dewi@email.com'
  },
  {
    id: 'ORD-2024-005',
    customerName: 'Eko Prasetyo',
    package: 'Intimate Package',
    date: '2024-03-11',
    status: 'Request',
    phone: '081234567894',
    email: 'eko@email.com'
  },
  {
    id: 'ORD-2024-006',
    customerName: 'Fitri Handayani',
    package: 'Custom Package',
    date: '2024-03-10',
    status: 'Request',
    phone: '081234567895',
    email: 'fitri@email.com'
  },
  {
    id: 'ORD-2024-007',
    customerName: 'Agus Setiawan',
    package: 'Deluxe Package',
    date: '2024-03-09',
    status: 'Approved',
    phone: '081234567896',
    email: 'agus@email.com'
  },
  {
    id: 'ORD-2024-008',
    customerName: 'Maya Sari',
    package: 'Express Package',
    date: '2024-03-08',
    status: 'Request',
    phone: '081234567897',
    email: 'maya@email.com'
  }
];

export default function OrderManagement() {
  const [orders, setOrders] = useState(initialOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Filter berdasarkan search
  const filteredOrders = orders.filter(order => {
    const query = searchQuery.toLowerCase();
    return (
      order.id.toLowerCase().includes(query) ||
      order.customerName.toLowerCase().includes(query) ||
      order.package.toLowerCase().includes(query) ||
      order.status.toLowerCase().includes(query)
    );
  });

  // Sort orders
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date) - new Date(a.date);
      case 'latest':
        return new Date(a.date) - new Date(b.date);
      case 'a-z':
        return a.customerName.localeCompare(b.customerName);
      default:
        return 0;
    }
  });

  // Handle toggle status
  const handleToggleStatus = (orderId) => {
    setOrders(orders.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          status: order.status === 'Request' ? 'Approved' : 'Request'
        };
      }
      return order;
    }));
  };

  // Format tanggal
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="order-management">
      <h2 className="order-management-title">Order Management</h2>

      <div className="order-controls">
        <div className="search-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by ID, customer name, package, or status..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="sort-wrapper">
          <label>Sort by:</label>
          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="latest">Latest</option>
            <option value="a-z">A-Z</option>
          </select>
        </div>
      </div>

      <div className="order-stats">
        <div className="stat-item">
          <span className="stat-number">{orders.filter(o => o.status === 'Request').length}</span>
          <span className="stat-label">Request</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{orders.filter(o => o.status === 'Approved').length}</span>
          <span className="stat-label">Approved</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{orders.length}</span>
          <span className="stat-label">Total Orders</span>
        </div>
      </div>

      <div className="order-table-wrapper">
        <table className="order-table">
          <thead>
            <tr>
              <th>ID Pesanan</th>
              <th>Nama Customer</th>
              <th>Paket</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {sortedOrders.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">
                  No orders found
                </td>
              </tr>
            ) : (
              sortedOrders.map(order => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td className="customer-name">{order.customerName}</td>
                  <td className="package-name">{order.package}</td>
                  <td className="order-date">{formatDate(order.date)}</td>
                  <td>
                    <span className={`status-badge status-${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    {order.status === 'Request' ? (
                      <button 
                        className="btn-approve"
                        onClick={() => handleToggleStatus(order.id)}
                        title="Approve Order"
                      >
                        <FaCheck /> Approve
                      </button>
                    ) : (
                      <button 
                        className="btn-revert"
                        onClick={() => handleToggleStatus(order.id)}
                        title="Revert to Request"
                      >
                        <FaUndo /> Batalkan
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}