import React from 'react';

const services = [
  {
    icon: 'bi-code-slash',
    title: 'Développement Web',
    description: 'Création de sites web modernes, responsives et optimisés SEO avec HTML, CSS, JavaScript et React.js.',
    color: 'primary',
  },
  {
    icon: 'bi-phone',
    title: 'Design Responsive',
    description: 'Intégration de maquettes pixel-perfect adaptées à tous les écrans, du mobile au desktop.',
    color: 'success',
  },
  {
    icon: 'bi-server',
    title: 'Développement Back-End',
    description: 'Développement de solutions back-end robustes avec PHP, MySQL et des APIs REST.',
    color: 'warning',
  },
  {
    icon: 'bi-search',
    title: 'Optimisation SEO',
    description: 'Amélioration du référencement naturel de votre site pour une meilleure visibilité sur les moteurs de recherche.',
    color: 'danger',
  },
  {
    icon: 'bi-github',
    title: 'Gestion de version',
    description: 'Utilisation de Git et GitHub pour un suivi rigoureux du code source et une collaboration efficace.',
    color: 'dark',
  },
  {
    icon: 'bi-lightning-charge',
    title: 'Performance Web',
    description: 'Optimisation des performances (temps de chargement, Core Web Vitals) pour une expérience utilisateur optimale.',
    color: 'info',
  },
];

function Services() {
  return (
    <section>
      <div className="container">
        <h1 className="text-center mb-2">Mes Services</h1>
        <p className="text-center text-muted mb-5">Ce que je peux faire pour vous</p>
        <div className="row gy-4">
          {services.map((service, i) => (
            <div key={i} className="col-12 col-sm-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm card-hover p-2">
                <div className="card-body text-center">
                  <div className={`mb-3 text-${service.color}`} style={{ fontSize: '2.5rem' }}>
                    <i className={`bi ${service.icon}`}></i>
                  </div>
                  <h5 className="card-title">{service.title}</h5>
                  <p className="card-text text-muted">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;