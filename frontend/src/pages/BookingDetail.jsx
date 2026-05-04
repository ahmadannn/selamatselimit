import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Footer from '../components/Footer';
import './BookingDetail.css';

const BookingDetail = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    // Placeholder data based on image
    setBooking({
      id: id || '1',
      ref: 'LX-2024-89A',
      title: 'Pertunangan',
      date: '24 Oktober 2024',
      time: '14:00 (Waktu Lokal)',
      location: 'Uluwatu, Bali, Indonesia',
      package: 'Monograf Pernikahan Destinasi',
      status: 'Terkonfirmasi',
      notes: 'Preferensi untuk gaya editorial, momen candid dibandingkan potret berpose. Fokus pada detail arsitektur vila dan pencahayaan sekitar selama golden hour. Meminta kerahasiaan ketat di media sosial hingga 3 bulan setelah acara.'
    });
  }, [id]);

  if (!booking) return <div className="p-8">Loading...</div>;

  return (
    <div className="booking-detail-page">
      <div className="detail-container">
        
        {/* Header */}
        <div className="detail-header">
          <div>
            <h1 className="detail-title">Detail Pemesanan</h1>
            <div className="detail-meta">
              <Badge status={booking.status} />
              <span className="ref-number">REF: {booking.ref}</span>
            </div>
          </div>
          <Button variant="primary">HUBUNGI FOTOGRAFER</Button>
        </div>

        <div className="detail-layout">
          
          {/* Main Content (Left) */}
          <div className="detail-main">
            <div className="detail-card">
              <h2 className="card-title">{booking.title}</h2>
              
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-icon">📅</span>
                  <div>
                    <div className="info-label">TANGGAL</div>
                    <div className="info-value">{booking.date}</div>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">⏱️</span>
                  <div>
                    <div className="info-label">WAKTU</div>
                    <div className="info-value">{booking.time}</div>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">📍</span>
                  <div>
                    <div className="info-label">LOKASI</div>
                    <div className="info-value">{booking.location}</div>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">📦</span>
                  <div>
                    <div className="info-label">PAKET</div>
                    <div className="info-value">{booking.package}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="detail-card bg-gray">
              <h2 className="card-title">Persyaratan Klien</h2>
              <p className="client-notes">{booking.notes}</p>
              <button className="text-link mt-4">PERBARUI CATATAN</button>
            </div>
          </div>

          {/* Sidebar (Right) */}
          <div className="detail-sidebar">
            <h3 className="sidebar-title">STATUS PERJALANAN</h3>
            
            <div className="timeline">
              <div className="timeline-item completed">
                <div className="timeline-marker">✓</div>
                <div className="timeline-content">
                  <h4>Pemesanan Diminta</h4>
                  <p>12 Mei 2024</p>
                </div>
              </div>
              
              <div className="timeline-item completed">
                <div className="timeline-marker">✓</div>
                <div className="timeline-content">
                  <h4>Fotografer Terkonfirmasi</h4>
                  <p>15 Mei 2024</p>
                </div>
              </div>
              
              <div className="timeline-item current">
                <div className="timeline-marker">•</div>
                <div className="timeline-content">
                  <h4>Sesi Dijadwalkan</h4>
                  <p className="accent-text">AKAN DATANG</p>
                </div>
              </div>
              
              <div className="timeline-item pending">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h4>Pengiriman Galeri Akhir</h4>
                  <p>Perk. Nov 2024</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BookingDetail;
