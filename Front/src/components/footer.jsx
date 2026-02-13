import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section pt-5 pb-3" style={{ background: '#392c66' }}>
      <div className="container">
        <div className="row gy-4">
          
          {/* COLONNE 1 : À PROPOS */}
          <div className="col-lg-4 col-md-6">
            <h5 className="brand-name text-white mb-3">
              CODE<span style={{ color: '#ffc107' }}>PROMO</span>
            </h5>
            <p className="text-light-50 small">
              Votre plateforme de confiance pour dénicher les meilleurs codes promotionnels. 
              Économisez intelligemment sur vos marques préférées chaque jour.
            </p>
            {/*<div className="d-flex gap-3 mt-4">
              <a href="#" className="text-white fs-5"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white fs-5"><i className="bi bi-twitter-x"></i></a>
              <a href="#" className="text-white fs-5"><i className="bi bi-linkedin"></i></a>
            </div>*/}
          </div>

          <div className="col-lg-2 col-md-6 ms-lg-auto">
            <h6 className="text-white fw-bold mb-3">Navigation</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#home">Accueil</a></li>
              <li><a href="#avantages">Avantages</a></li>
              <li><a href="#comment">Comment ça marche</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Légal</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#">Mentions Légales</a></li>
              <li><a href="#">Politique de Confidentialité</a></li>
              <li><a href="#">Conditions d'Utilisation</a></li>
            </ul>
          </div>

          {/* COLONNE 4 : NEWSLETTER MINI */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Newsletter</h6>
            <p className="text-light-50 small">Recevez les nouveaux codes par mail.</p>
            <div className="input-group mb-3">
              <input type="email" className="form-control form-control-sm border-0" placeholder="Email" />
              <button className="btn btn-warning btn-sm" type="button">OK</button>
            </div>
          </div>

        </div>

        <hr className="my-4 border-secondary opacity-25" />

        {/* COPYRIGHT */}
        <div className="row align-items-center">
          <div className="col-md-12 text-center">
            <p className="text-light-50 small mb-0">
              © {new Date().getFullYear()} <strong>CodePromo</strong>. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;