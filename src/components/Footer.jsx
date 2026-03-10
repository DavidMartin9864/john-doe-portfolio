import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const realisations = [
    { label: 'Site E-commerce', path: '/portfolio' },
    { label: 'Application Todo', path: '/portfolio' },
    { label: 'Dashboard Admin', path: '/portfolio' },
    { label: 'Blog Personnel', path: '/portfolio' },
  ];

  return (
    <footer className="py-5 mt-5">
      <div className="container">
        <div className="row gy-4">

          <div className="col-12 col-md-4">
            <h5>John Doe</h5>
            <p className="mb-1"><i className="bi bi-geo-alt-fill me-2"></i>12 rue de la Paix, 75001 Paris</p>
            <p className="mb-1"><i className="bi bi-telephone-fill me-2"></i>+33 6 12 34 56 78</p>
            <div className="mt-3">
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer nofollow" className="social-icon" aria-label="GitHub">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer nofollow" className="social-icon" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer nofollow" className="social-icon" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <h5>Navigation</h5>
            <ul className="list-unstyled">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Réalisations</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h5>Dernières réalisations</h5>
            <ul className="list-unstyled">
              {realisations.map((r, i) => (
                <li key={i}><Link to={r.path}>{r.label}</Link></li>
              ))}
            </ul>
          </div>

        </div>

        <hr className="border-secondary mt-4" />
        <p className="text-center mb-0" style={{ fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} John Doe — Développeur Web |{' '}
          <Link to="/mentions-legales">Mentions légales</Link>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
