import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Button from '../components/Button';
import './Booking.css';

const Booking = () => {
  const navigate = useNavigate();
  const [selectedPackage, setSelectedPackage] = useState('Pernikahan Destinasi');
  const [selectedDate, setSelectedDate] = useState('14');
  const [selectedTime, setSelectedTime] = useState('13:00');
  const [location, setLocation] = useState('Ubud, Bali');

  const packages = [
    {
      id: 'Potret Editorial',
      title: 'Potret Editorial',
      price: 'Rp12.500.000',
      desc: 'Pengalaman studio yang disesuaikan yang berfokus pada potret minimalis...',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500&auto=format&fit=crop'
    },
    {
      id: 'Pernikahan Destinasi',
      title: 'Pernikahan Destinasi',
      price: 'Rp70.000.000',
      desc: 'Cakupan naratif komprehensif untuk perayaan multi-hari mewah.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=500&auto=format&fit=crop'
    },
    {
      id: 'Pemotretan Komersial',
      title: 'Pemotretan Komersial',
      price: 'Rp35.000.000',
      desc: 'Citra yang dirancang khusus untuk meningkatkan identitas merek dan...',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500&auto=format&fit=crop'
    }
  ];

  const times = ['09:00', '10:30', '13:00', '14:30', '16:00'];

  const handleConfirm = () => {
    // Navigate to a simulated booking detail page
    navigate('/booking/1');
  };

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="booking-header">
          <h1 className="booking-title">Pesan Sesi</h1>
          <p className="booking-subtitle">Pilih pengalaman yang Anda inginkan, waktu yang tepat, dan lokasi untuk memesan sesi eksklusif Anda dengan Luxe Photography.</p>
        </div>

        <div className="booking-layout">
          {/* Left Form Content */}
          <div className="booking-form">
            
            {/* Step 1 */}
            <div className="step-section">
              <h2 className="step-title"><span className="step-num">LANGKAH 01</span> Pilih Paket</h2>
              <div className="packages-grid">
                {packages.map(pkg => (
                  <div 
                    key={pkg.id} 
                    className={`package-card ${selectedPackage === pkg.id ? 'selected' : ''}`}
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    <div className="package-img-wrapper">
                      <img src={pkg.image} alt={pkg.title} className="package-img" />
                      {selectedPackage === pkg.id && (
                        <div className="check-circle">✓</div>
                      )}
                    </div>
                    <div className="package-info">
                      <div className="package-header">
                        <h3>{pkg.title}</h3>
                        <span className="price">{pkg.price}</span>
                      </div>
                      <p>{pkg.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div className="step-section">
              <h2 className="step-title"><span className="step-num">LANGKAH 02</span> Pilih Tanggal</h2>
              <div className="calendar-card">
                <div className="calendar-header">
                  <button className="cal-btn">{'<'}</button>
                  <span className="cal-month">OKTOBER 2024</span>
                  <button className="cal-btn">{'>'}</button>
                </div>
                <div className="calendar-grid">
                  {['M','S','S','R','K','J','S'].map(d => <div key={d} className="cal-day-name">{d}</div>)}
                  
                  {/* Dummy empty cells */}
                  <div className="cal-cell empty">29</div>
                  <div className="cal-cell empty">30</div>
                  
                  {/* Days */}
                  {[...Array(19)].map((_, i) => {
                    const day = (i + 1).toString();
                    return (
                      <div 
                        key={day} 
                        className={`cal-cell ${selectedDate === day ? 'selected' : ''}`}
                        onClick={() => setSelectedDate(day)}
                      >
                        {day}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="step-section">
              <h2 className="step-title"><span className="step-num">LANGKAH 03</span> Pilih Waktu</h2>
              <div className="times-grid">
                {times.map(time => (
                  <button 
                    key={time}
                    className={`time-btn ${selectedTime === time ? 'selected' : ''}`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4 */}
            <div className="step-section">
              <h2 className="step-title"><span className="step-num">LANGKAH 04</span> Masukkan Lokasi</h2>
              <div className="location-input">
                <span className="loc-label">TEMPAT ATAU KOTA</span>
                <div className="loc-field">
                  <span className="loc-icon">📍</span>
                  <input 
                    type="text" 
                    value={location} 
                    onChange={(e) => setLocation(e.target.value)} 
                    placeholder="Masukkan lokasi..."
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Right Sidebar */}
          <div className="booking-sidebar">
            <div className="summary-card">
              <h3 className="summary-title">Ringkasan Pemesanan</h3>
              
              <div className="summary-details">
                <div className="sum-item">
                  <span className="sum-label">PAKET</span>
                  <span className="sum-value">{selectedPackage}</span>
                </div>
                <div className="sum-item">
                  <span className="sum-label">TANGGAL</span>
                  <span className="sum-value">{selectedDate} Oktober 2024</span>
                </div>
                <div className="sum-item">
                  <span className="sum-label">WAKTU</span>
                  <span className="sum-value">{selectedTime}</span>
                </div>
                <div className="sum-item">
                  <span className="sum-label">LOKASI</span>
                  <span className="sum-value">{location}</span>
                </div>
              </div>

              <div className="summary-total">
                <span className="total-label">TOTAL ESTIMASI</span>
                <span className="total-price">
                  {packages.find(p => p.id === selectedPackage)?.price || 'Rp0'}
                </span>
              </div>

              <Button variant="primary" fullWidth onClick={handleConfirm}>
                KONFIRMASI PEMESANAN
              </Button>
              <p className="summary-footer">Tidak ada pembayaran yang diperlukan hingga konfirmasi akhir.</p>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Booking;
