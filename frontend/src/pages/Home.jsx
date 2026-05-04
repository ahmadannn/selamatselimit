import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Button from '../components/Button';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop")' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">Abadikan Momen<br/>Terbaik Anda</h1>
          <p className="hero-subtitle">Fotografi kelas atas untuk pernikahan, potret, dan komersial. Ruang yang didedikasikan untuk visual tak lekang oleh waktu.</p>
          <Link to="/booking">
            <Button variant="primary">PESAN SEKARANG</Button>
          </Link>
        </div>
      </section>

      {/* Featured Works */}
      <section className="featured-works container">
        <h2 className="section-title">Karya Pilihan</h2>
        <div className="masonry-grid">
          <img src="https://images.unsplash.com/photo-1518049362265-d5b2a6467637?q=80&w=1000&auto=format&fit=crop" alt="Featured 1" className="masonry-item" />
          <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop" alt="Featured 2" className="masonry-item" />
          <img src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1000&auto=format&fit=crop" alt="Featured 3" className="masonry-item" />
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop" alt="Featured 4" className="masonry-item" />
        </div>
        <div className="text-center mt-8">
          <Button variant="outline">LIHAT SEMUA KARYA</Button>
        </div>
      </section>

      {/* Special Offers */}
      <section className="special-offers bg-gray">
        <div className="container">
          <div className="offers-header">
            <h2 className="section-title" style={{marginBottom: 0}}>Penawaran Khusus</h2>
            <p className="offers-desc">Paket eksklusif yang dirancang untuk memenuhi kebutuhan khusus Anda.</p>
          </div>
          <div className="offers-grid">
            <div className="offer-card">
              <div className="offer-icon">📷</div>
              <h3 className="offer-title">Potret Editorial</h3>
              <p className="offer-text">Sesi studio berkelas tinggi. Pencahayaan sempurna, retouche halus, dan arahan gaya penuh untuk estetika layaknya majalah.</p>
              <Link to="/booking" className="offer-link">PESAN SEKARANG →</Link>
            </div>
            <div className="offer-card">
              <div className="offer-icon">💍</div>
              <h3 className="offer-title">Pernikahan Destinasi</h3>
              <p className="offer-text">Dokumentasi utuh perjalanan perayaan cinta Anda di berbagai belahan dunia. Liputan eksklusif dari pra-nikah hingga resepsi utama.</p>
              <Link to="/booking" className="offer-link">PESAN SEKARANG →</Link>
            </div>
            <div className="offer-card">
              <div className="offer-icon">🏢</div>
              <h3 className="offer-title">Pemasaran Komersial</h3>
              <p className="offer-text">Aset visual berdampak tinggi untuk identitas merek, kampanye iklan, dan materi pemasaran komersial dengan standar tertinggi.</p>
              <Link to="/booking" className="offer-link">PESAN SEKARANG →</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
