import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './CatalogDetail.css';

const packages = [
  {
    id: 'silver',
    name: 'Silver Package',
    description: [
      'Dekorasi minimalis tema rustic/modern untuk 100 pax',
      'Venue indoor/outdoor pilihan area Jabodetabek',
      'MC profesional & musik akustik',
      'Dokumentasi foto 80 file edit, 1 album softcover',
      'Free konsultasi rundown & vendor',
      'Crew 6 orang, koordinasi vendor',
      'Include photobooth mini',
      'Gratis wedding checklist digital',
      '*Exclude catering, transport luar kota'
    ],
    images: [require('../assets/silver.jpg')],
    originalPrice: 9500000,
    discountedPrice: 8000000,
    discount: 1500000,
    vendor: {
      name: 'Herwindograph Photo & Film',
      location: 'Photography - Semarang, ID',
      rating: 4,
      reviews: 32,
      logo: require('../assets/silver.jpg')
    }
  },
  {
    id: 'gold',
    name: 'Gold Package',
    description: [
      'Dekorasi premium: Pelaminan full, bunga segar, photo booth',
      'Venue: Gedung premium kapasitas 350 orang',
      'MC & Musik: MC profesional, band 4 personel',
      'Dokumentasi: 2 fotografer, 2 videografer, cetak album',
      'Catering: 300 pax menu prasmanan',
      'Tim WO: 5 crew pendamping acara'
    ],
    images: [require('../assets/gold.jpg')],
    originalPrice: 16500000,
    discountedPrice: 14000000,
    discount: 2500000,
    vendor: {
      name: 'Elegant Events',
      location: 'Event Organizer - Jakarta, ID',
      rating: 5,
      reviews: 48,
      logo: require('../assets/gold.jpg')
    }
  },
  {
    id: 'platinum',
    name: 'Platinum Package',
    description: [
      'Dekorasi mewah: Pelaminan eksklusif, bunga impor, custom backdrop',
      'Venue: Hotel berbintang kapasitas 500 orang',
      'MC & Musik: MC profesional, band 6 personel',
      'Dokumentasi: 3 fotografer, 3 videografer, drone, album premium',
      'Catering: 500 pax menu internasional',
      'Tim WO: 8 crew'
    ],
    images: [require('../assets/platinum.jpg')],
    originalPrice: 26000000,
    discountedPrice: 22000000,
    discount: 4000000,
    vendor: {
      name: 'Luxury Wedding Co',
      location: 'Wedding Planner - Jakarta, ID',
      rating: 5,
      reviews: 62,
      logo: require('../assets/platinum.jpg')
    }
  },
  {
    id: 'diamond',
    name: 'Diamond Package',
    description: [
      'Venue premium dengan dekorasi mewah',
      'Tim profesional lengkap',
      'MC & Musik: MC profesional, band 8 personel',
      'Dokumentasi: 4 fotografer, 4 videografer, drone, cetak album eksklusif',
      'Catering: 1000 pax menu internasional',
      'Tim WO: 12 crew'
    ],
    images: [require('../assets/diamond.jpg')],
    originalPrice: 41000000,
    discountedPrice: 35000000,
    discount: 6000000,
    vendor: {
      name: 'Diamond Events',
      location: 'Wedding Planner - Jakarta, ID',
      rating: 5,
      reviews: 75,
      logo: require('../assets/diamond.jpg')
    }
  },
  {
    id: 'intimate',
    name: 'Intimate Package',
    description: [
      'Dekorasi minimalis untuk 50 tamu',
      'Venue kecil dan nyaman',
      'MC basic',
      'Dokumentasi: 1 fotografer',
      'Catering: 50 pax menu prasmanan',
      'Tim WO: 2 crew'
    ],
    images: [require('../assets/intimate.jpg')],
    originalPrice: 7500000,
    discountedPrice: 6500000,
    discount: 1000000,
    vendor: {
      name: 'Simple Weddings',
      location: 'Event Organizer - Jakarta, ID',
      rating: 4,
      reviews: 28,
      logo: require('../assets/intimate.jpg')
    }
  },
  {
    id: 'custom',
    name: 'Custom Package',
    description: [
      'Paket bisa disesuaikan dengan kebutuhan kamu',
      'Bisa pilih vendor sendiri',
      'Layanan dan fitur custom',
      'Konsultasi dengan tim WO'
    ],
    images: [require('../assets/custom.jpg')],
    originalPrice: 0,
    discountedPrice: 10000000,
    discount: 0,
    vendor: {
      name: 'Custom Wedding Solutions',
      location: 'Wedding Planner - Jakarta, ID',
      rating: 5,
      reviews: 41,
      logo: require('../assets/custom.jpg')
    }
  },
  {
    id: 'deluxe',
    name: 'Deluxe Package',
    description: [
      'Dekorasi tematik, entertainment lengkap',
      'Dokumentasi: 2 fotografer, 2 videografer',
      'Catering: 350 pax',
      'MC & Musik: MC profesional, band 4 personel',
      'Tim WO: 6 crew'
    ],
    images: [require('../assets/deluxe.jpg')],
    originalPrice: 34000000,
    discountedPrice: 29000000,
    discount: 5000000,
    vendor: {
      name: 'Deluxe Events',
      location: 'Event Organizer - Jakarta, ID',
      rating: 5,
      reviews: 55,
      logo: require('../assets/deluxe.jpg')
    }
  },
  {
    id: 'express',
    name: 'Express Package',
    description: [
      'Paket wedding organizer untuk acara mendadak',
      'Crew siap on-call',
      'Dekorasi simple',
      'Venue sesuai permintaan',
      'Dokumentasi: 1 fotografer',
      'Catering: 50 pax'
    ],
    images: [require('../assets/express.jpg')],
    originalPrice: 6500000,
    discountedPrice: 5500000,
    discount: 1000000,
    vendor: {
      name: 'Quick Wedding Services',
      location: 'Event Organizer - Jakarta, ID',
      rating: 4,
      reviews: 19,
      logo: require('../assets/express.jpg')
    }
  }
];

function formatCurrency(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export default function CatalogDetail() {
  const [imgIdx, setImgIdx] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [voucher, setVoucher] = useState('');
  
  const { id } = useParams();
  const navigate = useNavigate();
  const pkg = packages.find(p => p.id === id);

  const handleOrderNow = () => {
    if (!paymentMethod) {
      alert('Please select payment method first!');
      return;
    }
    sessionStorage.setItem(`payment_${id}`, paymentMethod);
    navigate(`/catalog/${id}/order`);
  };

  if (!pkg) return <div style={{ padding: 80, textAlign: 'center' }}>Paket tidak ditemukan.</div>;

  return (
    <section className="catalog-detail-section">
      <div className="catalog-detail-container">
        <div className="catalog-detail-left">
          <h1 className="catalog-detail-title">{pkg.name}</h1>
          
          <ul className="catalog-detail-desc">
            {pkg.description.map((d, i) => <li key={i}>{d}</li>)}
          </ul>

          <div className="vendor-card">
            <img src={pkg.vendor.logo} alt={pkg.vendor.name} className="vendor-logo" />
            <div className="vendor-info">
              <h3 className="vendor-name">{pkg.vendor.name}</h3>
              <p className="vendor-location">{pkg.vendor.location}</p>
              <div className="vendor-rating">
                <span className="star">★</span> {pkg.vendor.rating} ({pkg.vendor.reviews} Reviews)
              </div>
              <button className="vendor-profile-btn">Visit Vendor Profile</button>
            </div>
          </div>
        </div>

        <div className="catalog-detail-right">
          <div className="catalog-detail-img-wrapper">
            {pkg.images.length > 1 && (
              <button className="catalog-detail-img-nav nav-left" onClick={() => setImgIdx(imgIdx === 0 ? pkg.images.length - 1 : imgIdx - 1)}>
                ←
              </button>
            )}
            <img className="catalog-detail-img" src={pkg.images[imgIdx]} alt={pkg.name} />
            {pkg.images.length > 1 && (
              <button className="catalog-detail-img-nav nav-right" onClick={() => setImgIdx(imgIdx === pkg.images.length - 1 ? 0 : imgIdx + 1)}>
                →
              </button>
            )}
          </div>

          <div className="price-section">
            <div className="price-label">Price</div>
            {pkg.discount > 0 && (
              <>
                <div className="price-discount">Save {formatCurrency(pkg.discount)}</div>
                <div className="price-original">{formatCurrency(pkg.originalPrice)}</div>
              </>
            )}
            <div className="price-current">{formatCurrency(pkg.discountedPrice)}</div>
          </div>

          <div className="points-section">
            <span className="points-icon">🎁</span>
            <div className="points-text">
              <strong>Earn {Math.round(pkg.discountedPrice * 0.075 / 1000)} Wedding Points</strong>
              <p>Earn Wedding Points worth 7.5% of the transaction, use them as a discount on your next purchase.</p>
            </div>
          </div>

          <div className="form-section">
            <div className="form-group">
              <select 
                className="form-select" 
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="">Select payment method</option>
                <option value="va">Virtual Account Bank</option>
                <option value="cc">Credit Card</option>
                <option value="ewallet">E-Wallet (GoPay, OVO, Dana)</option>
                <option value="transfer">Transfer Bank</option>
              </select>
            </div>

            <div className="form-group">
              <input 
                type="text" 
                placeholder="Enter voucher code" 
                className="form-input"
                value={voucher}
                onChange={(e) => setVoucher(e.target.value)}
              />
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn-back" onClick={() => navigate('/catalog')}>Back</button>
            <button className="btn-order" onClick={handleOrderNow}>Order Now</button>
          </div>

          <p className="back-note">Click "Back" to return to the catalog</p>
        </div>
      </div>
    </section>
  );
}