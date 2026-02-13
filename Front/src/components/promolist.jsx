import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap'; 

const PromoList = () => {
  // 1. Fausses données (simulant la BDD Django)
  const promos = [
    {
      id: 1,
      title: "Réduction Nike Store",
      discount: "-30%",
      description: "Valable sur toute la collection Running et Lifestyle.",
      code: "NIKE30RUN",
      expiry: "30 Oct 2024",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
      category: "Sport"
    },
    {
      id: 2,
      title: "Uber Eats Livraison",
      discount: "Gratuit",
      description: "Frais de port offerts pour toute commande > 20€.",
      code: "UBERFREE24",
      expiry: "15 Nov 2024",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
      category: "Food"
    },
    {
      id: 3,
      title: "Abonnement Spotify",
      discount: "2 Mois offerts",
      description: "Pour tout nouvel abonnement Premium Duo ou Famille.",
      code: "SPOTIFY2M",
      expiry: "01 Dec 2024",
      image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&w=500&q=80",
      category: "Musique"
    },
    {
      id: 4,
      title: "H&M Mode Été",
      discount: "-15%",
      description: "Sur les articles signalés par une étiquette rouge.",
      code: "SUMMERHM",
      expiry: "Fin de semaine",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80",
      category: "Mode"
    },
    {
      id: 5,
      title: "TechZone Gaming",
      discount: "-50€",
      description: "Réduction immédiate sur l'achat d'une console PS5.",
      code: "GAMER50",
      expiry: "Stock limité",
      image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&w=500&q=80",
      category: "Tech"
    },
    {
      id: 6,
      title: "Burger King Menu",
      discount: "1 Menu offert",
      description: "Pour l'achat d'un menu XL, le deuxième est offert.",
      code: "WHOPPERKING",
      expiry: "Ce soir",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=500&q=80",
      category: "Food"
    }
  ];

  // États pour gérer la Modal (popup)
  const [showModal, setShowModal] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState(null);
  const [copied, setCopied] = useState(false);

  // Fonction pour ouvrir la modal
  const handleShowDetails = (promo) => {
    setSelectedPromo(promo);
    setShowModal(true);
    setCopied(false);
  };

  // Fonction de copie
  const handleCopy = () => {
    if (selectedPromo) {
      navigator.clipboard.writeText(selectedPromo.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="py-5 bg-light" style={{ minHeight: '100vh', marginTop: '60px' }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-primary">Tous nos Codes Promo</h2>
          <p className="text-muted">Explorez les meilleures offres du moment</p>
        </div>

        {/* GRILLE DES CARTES */}
        <div className="row g-4">
          {promos.map((promo) => (
            <div key={promo.id} className="col-md-6 col-lg-4">
              <div 
                className="card h-100 border-0 shadow-sm promo-card" 
                onClick={() => handleShowDetails(promo)}
                style={{ cursor: 'pointer', transition: 'all 0.3s' }}
              >
                <div className="position-relative">
                  <img src={promo.image} className="card-img-top" alt={promo.title} style={{ height: '200px', objectFit: 'cover' }} />
                  <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3 shadow-sm">
                    {promo.category}
                  </span>
                </div>
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="card-title fw-bold m-0">{promo.title}</h5>
                    <span className="badge bg-primary rounded-pill">{promo.discount}</span>
                  </div>
                  <p className="card-text text-muted small">{promo.description.substring(0, 50)}...</p>
                  <div className="d-grid mt-3">
                    <button className="btn btn-outline-primary btn-sm rounded-pill">
                      Voir le code & Détails
                    </button>
                  </div>
                </div>
                <div className="card-footer bg-white border-0 text-muted small">
                  <i className="bi bi-clock me-1"></i> Expire : {promo.expiry}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL DE DÉTAILS (Popup) */}
        {selectedPromo && (
          <div className={`modal fade ${showModal ? 'show d-block' : ''}`} tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                <div className="modal-header bg-primary text-white border-0">
                  <h5 className="modal-title fw-bold">{selectedPromo.title}</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body text-center p-4">
                  <img 
                    src={selectedPromo.image} 
                    alt={selectedPromo.title} 
                    className="rounded-3 mb-3 shadow-sm" 
                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  />
                  <h3 className="text-primary fw-bold mb-1">{selectedPromo.discount}</h3>
                  <p className="text-muted mb-4">{selectedPromo.description}</p>
                  
                  {/* ZONE DU CODE */}
                  <div className="bg-light p-3 rounded-3 border border-dashed d-flex align-items-center justify-content-between">
                    <span className="fw-bold fs-5 text-dark" style={{ letterSpacing: '2px' }}>
                      {selectedPromo.code}
                    </span>
                    <button 
                      className={`btn btn-sm fw-bold ${copied ? 'btn-success' : 'btn-warning'}`}
                      onClick={handleCopy}
                    >
                      {copied ? 'Copié !' : 'Copier'}
                    </button>
                  </div>
                  
                  <small className="text-muted mt-3 d-block">
                    Expire le : {selectedPromo.expiry}
                  </small>
                </div>
                <div className="modal-footer border-0 justify-content-center pb-4">
                  <button className="btn btn-light rounded-pill px-4" onClick={() => setShowModal(false)}>Fermer</button>
                  <a href="#" className="btn btn-primary rounded-pill px-4">Aller sur le site</a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PromoList;