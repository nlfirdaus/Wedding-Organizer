import React from 'react';
import weddingPhoto from '../assets/wedding-photo.jpg';
import './InfoSection.css';

export default function InfoSection() {
  return (
    <section className="info-section">
      <div className="info-image">
        <img src={weddingPhoto} alt="Traditional Wedding" />
      </div>
      <div className="info-text">
        <h3>What we do for you</h3>
        <h2>WEDDING ORGANIZER</h2>
        <p>
          Sudah booking venue, dan para vendor? Kini saatnya limpahkan teknis persiapan acaramu kepada tim Organizer. Sayang banget kan momen sekali seumur hidup kalau ga dinikmati? Tenang saja, ada kami yang memastikan semua persiapan berjalan sesuai rencana.
        </p>
        <p className="info-en">
          <em>
            You’ve booked all suppliers/vendors already? Now it’s time to focus on your personal preparation. You need a professional team to manage all the ordered details. This basic service is mandatory to make sure everything’s on track on your wedding day.
          </em>
        </p>
      </div>
    </section>
  );
}