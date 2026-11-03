import React, { useState } from 'react';
import './CatalogManagement.css';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';

// Data katalog awal lengkap dengan detail
const initialPackages = [
  {
    id: 'silver',
    name: 'Silver Package',
    price: 8000000,
    originalPrice: 9500000,
    description: 'Paket hemat untuk pernikahan intimate, sudah termasuk crew profesional dan tools basic.',
    detailDescription: [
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
    vendor: {
      name: 'Herwindograph Photo & Film',
      location: 'Photography - Semarang, ID',
      rating: 4,
      reviews: 32
    },
    image: require('../assets/silver.jpg'),
  },
  {
    id: 'gold',
    name: 'Gold Package',
    price: 14000000,
    originalPrice: 16500000,
    description: 'Lengkap untuk acara menengah, termasuk teknikal meeting, rundown, dan koordinator vendor.',
    detailDescription: [
      'Dekorasi premium: Pelaminan full, bunga segar, photo booth',
      'Venue: Gedung premium kapasitas 350 orang',
      'MC & Musik: MC profesional, band 4 personel',
      'Dokumentasi: 2 fotografer, 2 videografer, cetak album',
      'Catering: 300 pax menu prasmanan',
      'Tim WO: 5 crew pendamping acara'
    ],
    vendor: {
      name: 'Elegant Events',
      location: 'Event Organizer - Jakarta, ID',
      rating: 5,
      reviews: 48
    },
    image: require('../assets/gold.jpg'),
  },
  {
    id: 'platinum',
    name: 'Platinum Package',
    price: 22000000,
    originalPrice: 26000000,
    description: 'Full service, cocok untuk pesta besar, termasuk MC, rundown premium, dan dokumentasi.',
    detailDescription: [
      'Dekorasi mewah: Pelaminan eksklusif, bunga impor, custom backdrop',
      'Venue: Hotel berbintang kapasitas 500 orang',
      'MC & Musik: MC profesional, band 6 personel',
      'Dokumentasi: 3 fotografer, 3 videografer, drone, album premium',
      'Catering: 500 pax menu internasional',
      'Tim WO: 8 crew'
    ],
    vendor: {
      name: 'Luxury Wedding Co',
      location: 'Wedding Planner - Jakarta, ID',
      rating: 5,
      reviews: 62
    },
    image: require('../assets/platinum.jpg'),
  },
  {
    id: 'diamond',
    name: 'Diamond Package',
    price: 35000000,
    originalPrice: 41000000,
    description: 'Paket eksklusif dengan venue premium, dekorasi mewah, dan tim profesional lengkap.',
    detailDescription: [
      'Venue premium dengan dekorasi mewah',
      'Tim profesional lengkap',
      'MC & Musik: MC profesional, band 8 personel',
      'Dokumentasi: 4 fotografer, 4 videografer, drone, cetak album eksklusif',
      'Catering: 1000 pax menu internasional',
      'Tim WO: 12 crew'
    ],
    vendor: {
      name: 'Diamond Events',
      location: 'Wedding Planner - Jakarta, ID',
      rating: 5,
      reviews: 75
    },
    image: require('../assets/diamond.jpg'),
  },
  {
    id: 'intimate',
    name: 'Intimate Package',
    price: 6500000,
    originalPrice: 7500000,
    description: 'Paket khusus resepsi kecil hingga 50 tamu, sudah termasuk vendor basic.',
    detailDescription: [
      'Dekorasi minimalis untuk 50 tamu',
      'Venue kecil dan nyaman',
      'MC basic',
      'Dokumentasi: 1 fotografer',
      'Catering: 50 pax menu prasmanan',
      'Tim WO: 2 crew'
    ],
    vendor: {
      name: 'Simple Weddings',
      location: 'Event Organizer - Jakarta, ID',
      rating: 4,
      reviews: 28
    },
    image: require('../assets/intimate.jpg'),
  },
  {
    id: 'custom',
    name: 'Custom Package',
    price: 10000000,
    originalPrice: 10000000,
    description: 'Buat paket sesuai kebutuhanmu, bisa pilih vendor dan fitur sendiri.',
    detailDescription: [
      'Paket bisa disesuaikan dengan kebutuhan kamu',
      'Bisa pilih vendor sendiri',
      'Layanan dan fitur custom',
      'Konsultasi dengan tim WO'
    ],
    vendor: {
      name: 'Custom Wedding Solutions',
      location: 'Wedding Planner - Jakarta, ID',
      rating: 5,
      reviews: 41
    },
    image: require('../assets/custom.jpg'),
  },
  {
    id: 'deluxe',
    name: 'Deluxe Package',
    price: 29000000,
    originalPrice: 34000000,
    description: 'Paket lengkap dengan entertainment, dekorasi tematik, dan dokumentasi full.',
    detailDescription: [
      'Dekorasi tematik, entertainment lengkap',
      'Dokumentasi: 2 fotografer, 2 videografer',
      'Catering: 350 pax',
      'MC & Musik: MC profesional, band 4 personel',
      'Tim WO: 6 crew'
    ],
    vendor: {
      name: 'Deluxe Events',
      location: 'Event Organizer - Jakarta, ID',
      rating: 5,
      reviews: 55
    },
    image: require('../assets/deluxe.jpg'),
  },
  {
    id: 'express',
    name: 'Express Package',
    price: 5500000,
    originalPrice: 6500000,
    description: 'Paket wedding organizer untuk acara mendadak, crew siap on-call.',
    detailDescription: [
      'Paket wedding organizer untuk acara mendadak',
      'Crew siap on-call',
      'Dekorasi simple',
      'Venue sesuai permintaan',
      'Dokumentasi: 1 fotografer',
      'Catering: 50 pax'
    ],
    vendor: {
      name: 'Quick Wedding Services',
      location: 'Event Organizer - Jakarta, ID',
      rating: 4,
      reviews: 19
    },
    image: require('../assets/express.jpg'),
  }
];

function formatCurrency(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export default function CatalogManagement() {
  const [packages, setPackages] = useState(initialPackages);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentPackage, setCurrentPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    originalPrice: '',
    description: '',
    detailDescription: [''],
    vendorName: '',
    vendorLocation: '',
    vendorRating: '5',
    vendorReviews: '0',
    image: null,
    imagePreview: null
  });

  // Fungsi untuk membuka modal tambah
  const handleAdd = () => {
    setEditMode(false);
    setFormData({
      name: '',
      price: '',
      originalPrice: '',
      description: '',
      detailDescription: [''],
      vendorName: '',
      vendorLocation: '',
      vendorRating: '5',
      vendorReviews: '0',
      image: null,
      imagePreview: null
    });
    setShowModal(true);
  };

  // Fungsi untuk membuka modal edit
  const handleEdit = (pkg) => {
    setEditMode(true);
    setCurrentPackage(pkg);
    setFormData({
      name: pkg.name,
      price: pkg.price.toString(),
      originalPrice: pkg.originalPrice.toString(),
      description: pkg.description,
      detailDescription: pkg.detailDescription || [''],
      vendorName: pkg.vendor.name,
      vendorLocation: pkg.vendor.location,
      vendorRating: pkg.vendor.rating.toString(),
      vendorReviews: pkg.vendor.reviews.toString(),
      image: null,
      imagePreview: pkg.image
    });
    setShowModal(true);
  };

  // Fungsi untuk hapus
  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus paket ini?')) {
      setPackages(packages.filter(pkg => pkg.id !== id));
    }
  };

  // Handle perubahan input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle detail description
  const handleDetailDescChange = (index, value) => {
    const newDetails = [...formData.detailDescription];
    newDetails[index] = value;
    setFormData(prev => ({ ...prev, detailDescription: newDetails }));
  };

  const addDetailDescItem = () => {
    setFormData(prev => ({
      ...prev,
      detailDescription: [...prev.detailDescription, '']
    }));
  };

  const removeDetailDescItem = (index) => {
    if (formData.detailDescription.length > 1) {
      const newDetails = formData.detailDescription.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, detailDescription: newDetails }));
    }
  };

  // Handle upload gambar
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: file,
          imagePreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const packageData = {
      name: formData.name,
      price: parseInt(formData.price),
      originalPrice: parseInt(formData.originalPrice),
      description: formData.description,
      detailDescription: formData.detailDescription.filter(d => d.trim() !== ''),
      vendor: {
        name: formData.vendorName,
        location: formData.vendorLocation,
        rating: parseInt(formData.vendorRating),
        reviews: parseInt(formData.vendorReviews)
      },
      image: formData.imagePreview
    };

    if (editMode) {
      setPackages(packages.map(pkg => 
        pkg.id === currentPackage.id 
          ? { ...pkg, ...packageData }
          : pkg
      ));
    } else {
      const newPackage = {
        id: formData.name.toLowerCase().replace(/\s+/g, '-'),
        ...packageData
      };
      setPackages([...packages, newPackage]);
    }
    
    setShowModal(false);
  };

  return (
    <div className="catalog-management">
      <div className="catalog-management-header">
        <h2 className="catalog-management-title">Catalog Management</h2>
        <button className="btn-add-catalog" onClick={handleAdd}>
          <FaPlus /> Add Catalog
        </button>
      </div>

      <div className="catalog-table-wrapper">
        <table className="catalog-table">
          <thead>
            <tr>
              <th>Gambar</th>
              <th>Nama Paket</th>
              <th>Harga</th>
              <th>Deskripsi</th>
              <th>Vendor</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {packages.map(pkg => (
              <tr key={pkg.id}>
                <td>
                  <img 
                    src={pkg.image} 
                    alt={pkg.name} 
                    className="catalog-table-img"
                  />
                </td>
                <td className="catalog-table-name">{pkg.name}</td>
                <td className="catalog-table-price">
                  <div>{formatCurrency(pkg.price)}</div>
                  <div style={{ fontSize: '0.8rem', color: '#999', textDecoration: 'line-through' }}>
                    {formatCurrency(pkg.originalPrice)}
                  </div>
                </td>
                <td className="catalog-table-desc">{pkg.description}</td>
                <td>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{pkg.vendor.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#666' }}>{pkg.vendor.location}</div>
                </td>
                <td>
                  <div className="catalog-table-actions">
                    <button 
                      className="btn-edit"
                      onClick={() => handleEdit(pkg)}
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(pkg.id)}
                      title="Hapus"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="catalog-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="catalog-modal catalog-modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="catalog-modal-header">
              <h3>{editMode ? 'Edit Catalog' : 'Add New Catalog'}</h3>
              <button 
                className="btn-close-modal"
                onClick={() => setShowModal(false)}
              >
                <FaTimes />
              </button>
            </div>
            
            <form className="catalog-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Package Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Gold Package"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Discounted Price</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="e.g., 14000000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Original Price</label>
                  <input
                    type="number"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleInputChange}
                    placeholder="e.g., 16500000"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Short Description (for catalog card)</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Brief description..."
                  rows="2"
                  required
                />
              </div>

              <div className="form-group">
                <label>Detail Description (for detail page)</label>
                {formData.detailDescription.map((detail, index) => (
                  <div key={index} className="detail-desc-item">
                    <input
                      type="text"
                      value={detail}
                      onChange={(e) => handleDetailDescChange(index, e.target.value)}
                      placeholder={`Detail ${index + 1}`}
                      style={{ marginBottom: '8px' }}
                    />
                    {formData.detailDescription.length > 1 && (
                      <button
                        type="button"
                        className="btn-remove-detail"
                        onClick={() => removeDetailDescItem(index)}
                      >
                        <FaTimes />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  className="btn-add-detail"
                  onClick={addDetailDescItem}
                >
                  <FaPlus /> Add Detail Item
                </button>
              </div>

              <div className="form-section-title">Vendor Information</div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Vendor Name</label>
                  <input
                    type="text"
                    name="vendorName"
                    value={formData.vendorName}
                    onChange={handleInputChange}
                    placeholder="e.g., Elegant Events"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Vendor Location</label>
                  <input
                    type="text"
                    name="vendorLocation"
                    value={formData.vendorLocation}
                    onChange={handleInputChange}
                    placeholder="e.g., Event Organizer - Jakarta, ID"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Rating (1-5)</label>
                  <input
                    type="number"
                    name="vendorRating"
                    value={formData.vendorRating}
                    onChange={handleInputChange}
                    min="1"
                    max="5"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Number of Reviews</label>
                  <input
                    type="number"
                    name="vendorReviews"
                    value={formData.vendorReviews}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Upload Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="file-input"
                />
                {formData.imagePreview && (
                  <div className="image-preview">
                    <img src={formData.imagePreview} alt="Preview" />
                  </div>
                )}
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn-cancel"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  {editMode ? 'Update' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}