import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Footer from '../components/Footer';
import api from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    // Placeholder data for design
    setRecentBookings([
      { id: 1, date: '24 Okt 2024', type: 'Editorial Portrait', photographer: 'Julian Vance', status: 'Terkonfirmasi' },
      { id: 2, date: '28 Okt 2024', type: 'Brand Monograph', photographer: 'Clara Reed', status: 'Menunggu' },
      { id: 3, date: '15 Sep 2024', type: 'Studio Lookbook', photographer: 'Julian Vance', status: 'Selesai' },
    ]);
  }, []);

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        
        {/* Header Section */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Selamat Datang kembali,<br/>Eleanor</h1>
            <p className="dashboard-subtitle">Jadwal Anda terlihat tersusun indah. Anda memiliki 3 sesi mendatang minggu ini.</p>
          </div>
          <div className="dashboard-actions">
            <Button variant="outline" className="mr-4">BUKA OBROLAN</Button>
            <Link to="/booking">
              <Button variant="primary">PESAN SEKARANG</Button>
            </Link>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-label">TOTAL PEMESANAN</span>
              <span className="metric-icon">📊</span>
            </div>
            <div className="metric-value">124</div>
          </div>
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-label">SESI MENDATANG</span>
              <span className="metric-icon">📅</span>
            </div>
            <div className="metric-value">08</div>
          </div>
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-label">SESI SELESAI</span>
              <span className="metric-icon">✓</span>
            </div>
            <div className="metric-value">116</div>
          </div>
        </div>

        {/* Recent Bookings Table */}
        <div className="table-section">
          <h2 className="table-title">Pemesanan Terbaru</h2>
          <div className="table-wrapper">
            <table className="booking-table">
              <thead>
                <tr>
                  <th>TANGGAL</th>
                  <th>TIPE SESI</th>
                  <th>FOTOGRAFER</th>
                  <th>STATUS</th>
                  <th className="text-right">AKSI</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.date}</td>
                    <td>{booking.type}</td>
                    <td>
                      <div className="photographer-cell">
                        <div className="photographer-avatar">{booking.photographer.charAt(0)}</div>
                        <span>{booking.photographer}</span>
                      </div>
                    </td>
                    <td><Badge status={booking.status} /></td>
                    <td className="text-right">
                      <Link to={`/booking/${booking.id}`} className="action-link">LIHAT DETAIL</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
