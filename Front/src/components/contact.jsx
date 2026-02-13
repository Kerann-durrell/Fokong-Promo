import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', message: '' });

  // Configuration de tes liens
  const PHONE_NUMBER = "237621118167";
  const WHATSAPP_GROUP = "https://chat.whatsapp.com/votre_lien";
  const TELEGRAM_CHANNEL = "https://t.me/votre_canal";
  const INSTAGRAM_PROFILE = "https://instagram.com/votre_profil";

  const handleWhatsAppSend = (e) => {
    e.preventDefault();
    // Encodage du message pour l'URL
    const text = `Bonjour, je m'appelle ${formData.name}. ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${PHONE_NUMBER}?text=${encodedText}`, '_blank');
  };

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container py-5">
        <div className="row g-5">
          
          <div className="col-lg-6">
            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm">
              <h2 className="fw-bold mb-4 text-primary">Envoyez-nous un message</h2>
              <form onSubmit={handleWhatsAppSend}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Votre Nom</label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg bg-light border-0" 
                    placeholder="Ex: Jean Dupont"
                    required
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-semibold">Comment pouvons-nous vous aider ?</label>
                  <textarea 
                    className="form-control form-control-lg bg-light border-0" 
                    rows="4" 
                    placeholder="Posez votre question sur le code promo..."
                    required
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-success btn-lg w-100 fw-bold rounded-pill shadow-sm">
                  <i className="bi bi-whatsapp me-2"></i> Envoyer sur WhatsApp
                </button>
              </form>
            </div>
          </div>

          {/* COLONNE DROITE : RÉSEAUX SOCIAUX */}
          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">Rejoignez la communauté</h2>
            <p className="text-muted mb-4">Ne ratez plus aucun code promo ! Suivez-nous sur nos différents canaux pour des offres exclusives quotidiennes.</p>
            
            <div className="d-grid gap-3">
              {/* WhatsApp Group */}
              <a href={WHATSAPP_GROUP} target="_blank" rel="noreferrer" className="social-card wa-group shadow-sm">
                <div className="d-flex align-items-center">
                  <div className="icon-box"><i className="bi bi-people-fill"></i></div>
                  <div className="ms-3">
                    <h6 className="mb-0 fw-bold">Groupe WhatsApp</h6>
                    <small>Discussions et alertes en direct</small>
                  </div>
                </div>
              </a>

              {/* Telegram */}
              <a href={TELEGRAM_CHANNEL} target="_blank" rel="noreferrer" className="social-card telegram-chan shadow-sm">
                <div className="d-flex align-items-center">
                  <div className="icon-box"><i className="bi bi-telegram"></i></div>
                  <div className="ms-3">
                    <h6 className="mb-0 fw-bold">Canal Telegram</h6>
                    <small>Le catalogue complet des promos</small>
                  </div>
                </div>
              </a>

              {/* Instagram */}
              <a href={INSTAGRAM_PROFILE} target="_blank" rel="noreferrer" className="social-card insta-prof shadow-sm">
                <div className="d-flex align-items-center">
                  <div className="icon-box"><i className="bi bi-instagram"></i></div>
                  <div className="ms-3">
                    <h6 className="mb-0 fw-bold">Instagram</h6>
                    <small>Tutos et avis clients en Story</small>
                  </div>
                </div>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;