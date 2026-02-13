import React from 'react';

const promoCode = "AX1414";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Copiez le code",
      description: "Cliquez sur le bouton 'Copier' dans la section principale pour récupérer " + promoCode,
      icon: "bi-clipboard-check"
    },
    {
      number: "02",
      title: "Créez un Compte",
      description: "Créer un compte 1Xbet et dans la section code promo collez ce code",
      icon: "bi-cart-plus"
    },
    {
      number: "03",
      title: "Terminez la création de votre compte",
      description: "Remplissez les autres informations nécéssaires à la création dete votre comp",
      icon: "bi-percent"
    },
    {
      number: "04",
      title: "Profitez !",
      description: "Faites vous plaisir avec les 100% de bonus après votre dépôt et des cashback après chaque perte",
      icon: "bi-check2-circle"
    }
  ];

  return (
    <section id="comment" className="py-5 bg-white">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-primary">Comment ça marche ?</h2>
          <p className="text-muted">Quatre étapes simples pour économiser en moins de 2 minutes.</p>
        </div>

        <div className="row g-4">
          {steps.map((step, index) => (
            <div key={index} className="col-md-3">
              <div className="step-card text-center position-relative p-4">
                {/* Ligne de connexion entre les étapes (visible seulement sur desktop) */}
                {index < steps.length - 1 && (
                  <div className="step-line d-none d-lg-block"></div>
                )}
                
                <div className="step-number-circle mx-auto mb-4 shadow-sm">
                  {step.number}
                </div>
                
                <h5 className="fw-bold mb-3">{step.title}</h5>
                <p className="text-muted small px-2">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;