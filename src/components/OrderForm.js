import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './OrderForm.css';

const countries = [
  { code: '+62', label: 'Indonesia (+62)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+60', label: 'Malaysia (+60)' },
  { code: '+1',  label: 'United States (+1)' },
  { code: '+61', label: 'Australia (+61)' },
];

const packages = {
  silver: { name: 'Silver Package', price: 8000000 },
  gold: { name: 'Gold Package', price: 14000000 },
  platinum: { name: 'Platinum Package', price: 22000000 },
  diamond: { name: 'Diamond Package', price: 35000000 },
  intimate: { name: 'Intimate Package', price: 6500000 },
  custom: { name: 'Custom Package', price: 10000000 },
  deluxe: { name: 'Deluxe Package', price: 29000000 },
  express: { name: 'Express Package', price: 5500000 },
};

const paymentMethods = {
  'va': 'Virtual Account Bank',
  'cc': 'Credit Card',
  'ewallet': 'E-Wallet (GoPay, OVO, Dana)',
  'transfer': 'Transfer Bank'
};

function formatCurrency(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

export default function OrderForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Get payment method from sessionStorage (set from CatalogDetail)
  const savedPaymentMethod = sessionStorage.getItem(`payment_${id}`) || '';
  const paymentMethodLabel = paymentMethods[savedPaymentMethod] || 'Not Selected';

  const [form, setForm] = useState({
    bride: '', groom: '', email: '', date: '', guests: '', venue: '',
    country: countries[0].code, phone: '', story: ''
  });

  const packageData = packages[id] || { name: 'Unknown Package', price: 0 };
  const adminFee = 5000;
  const total = packageData.price + adminFee;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert('Your payment has been confirmed!\n' + JSON.stringify(form, null, 2));
  }

  return (
    <div className="order-form-bg">
      <div className="order-form-container">
        <button className="order-form-close" onClick={() => navigate(`/catalog/${id}`)} aria-label="Back to detail">
          &#10005;
        </button>
        <div className="order-form-header">
          <h2>Order Form</h2>
          <div className="order-form-subtitle">JeWePe Wedding Organizer</div>
        </div>
        <form className="order-form" onSubmit={handleSubmit} autoComplete="off">
          <div className="order-form-row">
            <div className="order-form-group">
              <label>Bride's Name *</label>
              <input type="text" name="bride" value={form.bride} onChange={handleChange} required placeholder="Enter bride's name" />
            </div>
            <div className="order-form-group">
              <label>Groom's Name *</label>
              <input type="text" name="groom" value={form.groom} onChange={handleChange} required placeholder="Enter groom's name" />
            </div>
            <div className="order-form-group">
              <label>Email *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" />
            </div>
          </div>
          <div className="order-form-row">
            <div className="order-form-group">
              <label>Wedding Date *</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} required />
            </div>
            <div className="order-form-group">
              <label>Number of Guests *</label>
              <input type="number" name="guests" value={form.guests} onChange={handleChange} required placeholder="e.g. 200" min="1" />
            </div>
            <div className="order-form-group">
              <label>Venue Preference *</label>
              <input type="text" name="venue" value={form.venue} onChange={handleChange} required placeholder="Outdoor / Hall / Hotel" />
            </div>
          </div>
          <div className="order-form-row">
            <div className="order-form-group select-country">
              <label>Country Code *</label>
              <select name="country" value={form.country} onChange={handleChange} required>
                {countries.map(c => (
                  <option key={c.code} value={c.code}>{c.label}</option>
                ))}
              </select>
            </div>
            <div className="order-form-group">
              <label>Phone / WhatsApp *</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} required placeholder="e.g. 812345678" />
            </div>
          </div>
          <div className="order-form-group full">
            <label>Tell us a bit about your dream wedding</label>
            <textarea name="story" value={form.story} onChange={handleChange} rows={3} placeholder="Share your wedding story or special requests..." />
          </div>

          {/* Payment Details Section */}
          <div className="payment-details-section">
            <h3 className="payment-details-title">Payment Details</h3>
            <div className="payment-details-card">
              <div className="payment-row">
                <span className="payment-label">Package</span>
                <span className="payment-value">{packageData.name}</span>
              </div>
              <div className="payment-row">
                <span className="payment-label">Package Price</span>
                <span className="payment-value">{formatCurrency(packageData.price)}</span>
              </div>
              <div className="payment-row">
                <span className="payment-label">Admin Fee</span>
                <span className="payment-value">{formatCurrency(adminFee)}</span>
              </div>
              <div className="payment-divider"></div>
              <div className="payment-row total">
                <span className="payment-label">Total Payment</span>
                <span className="payment-value">{formatCurrency(total)}</span>
              </div>
              <div className="payment-divider"></div>
              <div className="payment-row method">
                <span className="payment-label">Payment Method</span>
                <span className="payment-value">{paymentMethodLabel}</span>
              </div>
            </div>
          </div>

          <button className="order-form-submit" type="submit">Confirm Payment</button>
        </form>
      </div>
    </div>
  );
}