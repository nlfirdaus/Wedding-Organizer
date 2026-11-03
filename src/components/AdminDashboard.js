import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './AdminDashboard.css';
import { FaBars, FaBell, FaUserCircle, FaClipboardList, FaBox, FaShoppingCart, FaCog, FaSignOutAlt, FaChartBar } from 'react-icons/fa';
import CatalogManagement from './CatalogManagement';
import OrderManagement from './OrderManagement';

const menuItems = [
  { key: 'dashboard', label: 'Dashboard', icon: <FaChartBar /> },
  { key: 'website', label: 'Website Profile', icon: <FaCog /> },
  { key: 'catalog', label: 'Catalog', icon: <FaBox /> },
  { key: 'order', label: 'Order', icon: <FaShoppingCart /> },
  { key: 'report', label: 'Report', icon: <FaClipboardList /> },
  { key: 'logout', label: 'Logout', icon: <FaSignOutAlt /> }
];

const statsData = [
  {
    value: 12,
    title: 'Pesanan Request',
    label: 'Menunggu Persetujuan',
    icon: <FaClipboardList size={26} />,
  },
  {
    value: 28,
    title: 'Pesanan Approved',
    label: 'Telah Disetujui',
    icon: <FaClipboardList size={26} />,
  },
  {
    value: 45,
    title: 'Katalog Tersedia',
    label: 'Total Produk',
    icon: <FaBox size={26} />,
  },
  {
    value: 156,
    title: 'Paket Terjual',
    label: 'Total Penjualan',
    icon: <FaShoppingCart size={26} />,
  },
];

const monthlyOrders = [
  { month: 'Jan', orders: 15 },
  { month: 'Feb', orders: 22 },
  { month: 'Mar', orders: 18 },
  { month: 'Apr', orders: 28 },
  { month: 'Mei', orders: 25 },
  { month: 'Jun', orders: 32 },
  { month: 'Jul', orders: 38 },
  { month: 'Agt', orders: 35 },
  { month: 'Sep', orders: 40 }
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  // Detect active menu from URL
  useEffect(() => {
    const path = location.pathname;
    if (path === '/admin/dashboard') setActiveMenu('dashboard');
    else if (path === '/admin/catalog') setActiveMenu('catalog');
    else if (path === '/admin/order') setActiveMenu('order');
    else if (path === '/admin/website') setActiveMenu('website');
    else if (path === '/admin/report') setActiveMenu('report');
  }, [location]);

  // Handle menu click
  const handleMenuClick = (key) => {
    if (key === 'logout') {
      if (window.confirm('Apakah Anda yakin ingin logout?')) {
        navigate('/admin');
      }
    } else {
      navigate(`/admin/${key}`);
    }
  };

  // Chart bar logic
  const maxOrders = Math.max(...monthlyOrders.map(m => m.orders));
  const minBarHeight = 38;
  const maxBarHeight = 160;

  return (
    <div className="admin-dashboard-bg">
      {/* SIDEBAR */}
      <aside className={`admin-sidebar${sidebarOpen ? '' : ' closed'}`}>
        <div className="admin-sidebar-logo">JeWePe</div>
        <nav className="admin-sidebar-menu">
          {menuItems.map(item => (
            <div
              key={item.key}
              className={`admin-sidebar-item${activeMenu === item.key ? ' active' : ''}`}
              onClick={() => handleMenuClick(item.key)}
            >
              {item.icon && (
                <span className="sidebar-icon">{item.icon}</span>
              )}
              <span className="sidebar-label">{item.label}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <div className="admin-main-content">
        {/* TOPBAR */}
        <header className="admin-topbar">
          <button
            className="admin-sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            <FaBars size={22} />
          </button>
          <div className="admin-topbar-right">
            <FaBell size={22} className="admin-topbar-icon" />
            <FaUserCircle size={28} className="admin-topbar-icon" />
            <span className="admin-topbar-welcome">Welcome, Admin!</span>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <section className="admin-dashboard-content">
          {/* DASHBOARD */}
          {activeMenu === 'dashboard' && (
            <>
              <h2 className="dashboard-title">Dashboard Overview</h2>
              <div className="stats-grid">
                {statsData.map((stat, idx) => (
                  <div className="stat-card" key={idx}>
                    <div className="stat-icon">{stat.icon}</div>
                    <div className="stat-content">
                      <p className="stat-value">{stat.value}</p>
                      <h3 className="stat-title">{stat.title}</h3>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* BAR CHART */}
              <div className="chart-container">
                <h3 className="chart-title">Monthly Orders (2024)</h3>
                <div className="chart-bar-row">
                  {monthlyOrders.map((data, index) => {
                    const barHeight =
                      minBarHeight + ((data.orders / maxOrders) * (maxBarHeight - minBarHeight));
                    return (
                      <div className="chart-bar-container" key={index}>
                        <div
                          className="chart-bar"
                          style={{ height: `${barHeight}px` }}
                        >
                          <div className="chart-bar-value">{data.orders}</div>
                        </div>
                        <div className="chart-bar-label">{data.month}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* CATALOG MANAGEMENT */}
          {activeMenu === 'catalog' && <CatalogManagement />}

          {/* WEBSITE PROFILE */}
          {activeMenu === 'website' && (
            <div>
              <h2 className="dashboard-title">Website Profile Management</h2>
              <p style={{ color: '#666', fontSize: '1rem' }}>Fitur ini sedang dalam pengembangan...</p>
            </div>
          )}

          {/* ORDER MANAGEMENT */}
          {activeMenu === 'order' && (<OrderManagement />
          )}

          {/* REPORT */}
          {activeMenu === 'report' && (
            <div>
              <h2 className="dashboard-title">Report & Analytics</h2>
              <p style={{ color: '#666', fontSize: '1rem' }}>Fitur ini sedang dalam pengembangan...</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}