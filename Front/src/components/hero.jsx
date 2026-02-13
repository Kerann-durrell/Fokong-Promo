import React, { useState } from 'react';

const Hero = () => {
  const [isCopied, setIsCopied] = useState(false);
  
  const promoCode = "AX1414";

  const handleCopy = () => {

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(promoCode)
      .then(() => confirmCopy())
      .catch(() => fallbackCopy(promoCode)); // En cas d'erreur, on utilise le fallback
  } else {
    fallbackCopy(promoCode);
  }
};

const fallbackCopy = (text) => {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
    confirmCopy();
  } catch (err) {
    console.error('Erreur lors de la copie', err);
  }
  document.body.removeChild(textArea);
};

const confirmCopy = () => {
  setIsCopied(true);
  setTimeout(() => setIsCopied(false), 2000);
};

  return (
    <section className="hero-section d-flex align-items-center" style={{ minHeight: '90vh', paddingTop: '100px' }}>
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-lg-6 mb-5 mb-lg-0">
            <span className="badge bg-warning text-dark mb-3 px-3 py-2 rounded-pill">
              🔥 Offre Limitée
            </span>
            <h1 className="display-4 fw-bold mb-3" style={{ color: '#4e31aa' }}>
              Boostez vos Gains avec notre Code Promo: <span style={{ color: '#ffc107' }}>{promoCode}</span>
            </h1>
            <p className="lead text-muted mb-4">
              Profitez d'une réduction immédiate sur tous nos services premium. N'attendez plus pour faire des économies intelligentes.
            </p>

            <div className="promo-box p-4 mb-4 bg-white shadow-sm border rounded-3 d-inline-block position-relative">
              <p className="text-uppercase text-muted small mb-1 fw-bold">Votre Code Promo :</p>
              
              <div className="d-flex align-items-center gap-3">
                <h2 className="m-0 text-primary fw-bold" style={{ letterSpacing: '2px' }}>{promoCode}</h2>
                
                <button 
                  onClick={handleCopy} 
                  className={`btn btn-sm fw-bold shadow-sm transition-all ${isCopied ? 'btn-success' : 'btn-warning'}`}
                  style={{ minWidth: '100px' }} 
                >
                  {isCopied ? (
                    <span>
                      <i className="bi bi-check"></i> Copié !
                    </span>
                  ) : (
                    "Copier"
                  )}
                </button>
              </div>
              
              {/* Petit message de succès optionnel en dessous */}
              {isCopied && (
                <small className="text-success position-absolute bottom-0 start-0 mb-2 ms-4 fw-bold" style={{fontSize: '0.8rem'}}>
                  Code copié dans le presse-papier !
                </small>
              )}
            </div>

            {/* LISTE DES AVANTAGES */}
            <ul className="list-unstyled mt-3">
              <li className="mb-2 d-flex align-items-center">
                <span className="check-icon me-2">✓</span> 100% de bonus sur votre premier depôt
              </li>
              <li className="mb-2 d-flex align-items-center">
                <span className="check-icon me-2">✓</span> Cashback en cas de perte
              </li>
              <li className="mb-2 d-flex align-items-center">
                <span className="check-icon me-2">✓</span> et bien plus encore...
              </li>
            </ul>
          </div>

          {/* COLONNE IMAGE */}
          <div className="col-lg-6 text-center">
            <div className="image-wrapper position-relative">
              <div className="blob-shape"></div>
              <img 
                src="https://i.pinimg.com/736x/24/05/29/2405295292a9bb04a460b727933976c7.jpg" 
                alt="Shopping heureux" 
                className="img-fluid rounded-4 shadow-lg position-relative hero-img"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;