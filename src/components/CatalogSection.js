import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CatalogSection.css';

// Data katalog dengan id untuk routing
const packages = [
  {
    id: 'silver',
    name: 'Silver Package',
    desc: 'Paket hemat untuk pernikahan intimate, sudah termasuk crew profesional dan tools basic.',
    price: 'Rp 8.000.000',
    img: require('../assets/silver.jpg'),
  },
  {
    id: 'gold',
    name: 'Gold Package',
    desc: 'Lengkap untuk acara menengah, termasuk teknikal meeting, rundown, dan koordinator vendor.',
    price: 'Rp 14.000.000',
    img: require('../assets/gold.jpg'),
  },
  {
    id: 'platinum',
    name: 'Platinum Package',
    desc: 'Full service, cocok untuk pesta besar, termasuk MC, rundown premium, dan dokumentasi.',
    price: 'Rp 22.000.000',
    img: require('../assets/platinum.jpg'),
  },
  {
    id: 'diamond',
    name: 'Diamond Package',
    desc: 'Paket eksklusif dengan venue premium, dekorasi mewah, dan tim profesional lengkap.',
    price: 'Rp 35.000.000',
    img: require('../assets/diamond.jpg'),
  },
  {
    id: 'intimate',
    name: 'Intimate Package',
    desc: 'Paket khusus resepsi kecil hingga 50 tamu, sudah termasuk vendor basic.',
    price: 'Rp 6.500.000',
    img: require('../assets/intimate.jpg'),
  },
  {
    id: 'custom',
    name: 'Custom Package',
    desc: 'Buat paket sesuai kebutuhanmu, bisa pilih vendor dan fitur sendiri.',
    price: 'Mulai Rp 10.000.000',
    img: require('../assets/custom.jpg'),
  },
  {
    id: 'deluxe',
    name: 'Deluxe Package',
    desc: 'Paket lengkap dengan entertainment, dekorasi tematik, dan dokumentasi full.',
    price: 'Rp 29.000.000',
    img: require('../assets/deluxe.jpg'),
  },
  {
    id: 'express',
    name: 'Express Package',
    desc: 'Paket wedding organizer untuk acara mendadak, crew siap on-call.',
    price: 'Rp 5.500.000',
    img: require('../assets/express.jpg'),
  },
];

export default function CatalogSection() {
  const navigate = useNavigate();

  return (
    <section className="catalog-section">
      <h2 className="catalog-title">Our Catalog</h2>
      <div className="catalog-desc">
        Pilih paket wedding organizer sesuai kebutuhan dan budget kamu.
      </div>
      <div className="catalog-scroll-wrapper">
        <div className="catalog-list">
          {packages.map((pkg, idx) => (
            <div className="catalog-card" key={pkg.id}>
              <img src={pkg.img} alt={pkg.name} className="catalog-img" />
              <div className="catalog-card-content">
                <div className="catalog-card-title">{pkg.name}</div>
                <div className="catalog-card-desc">{pkg.desc}</div>
                <div className="catalog-card-bottom">
                  <div className="catalog-card-price">{pkg.price}</div>
                  <button
                    className="catalog-card-detail"
                    onClick={() => navigate(`/catalog/${pkg.id}`)}
                  >
                    See Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}