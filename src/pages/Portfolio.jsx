import React from 'react';

const projets = [
  {
    titre: 'Site E-commerce',
    description: 'Boutique en ligne développée avec React et une API REST. Gestion du panier, paiement et espace client.',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?w=600',
  },
  {
    titre: 'Application Todo',
    description: 'Application de gestion de tâches avec React Hooks, localStorage et filtres dynamiques.',
    tags: ['React', 'CSS'],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600',
  },
  {
    titre: 'Dashboard Admin',
    description: 'Interface d\'administration avec graphiques en temps réel, gestion d\'utilisateurs et de données.',
    tags: ['React', 'Chart.js', 'Bootstrap'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
  },
  {
    titre: 'Blog Personnel',
    description: 'Blog avec système de catégories, recherche full-text et gestion des commentaires.',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600',
  },
  {
    titre: 'Site Vitrine Restaurant',
    description: 'Site vitrine pour un restaurant avec menu interactif, galerie photos et formulaire de réservation.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600',
  },
  {
    titre: 'Application Météo',
    description: 'Application météo consommant une API externe avec géolocalisation et prévisions sur 7 jours.',
    tags: ['React', 'API REST'],
    image: 'https://images.unsplash.com/photo-1504608524841-42584120d693?w=600',
  },
];

function Portfolio() {
  return (
    <section>
      <div className="container">
        <h1 className="text-center mb-2">Mes Réalisations</h1>
        <p className="text-center text-muted mb-5">Quelques projets réalisés durant ma formation</p>
        <div className="row gy-4">
          {projets.map((projet, i) => (
            <div key={i} className="col-12 col-sm-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm card-hover">
                <img
                  src={projet.image}
                  className="card-img-top"
                  alt={`Capture d'écran du projet : ${projet.titre}`}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{projet.titre}</h5>
                  <p className="card-text text-muted flex-grow-1">{projet.description}</p>
                  <div className="mb-3">
                    {projet.tags.map((tag, j) => (
                      <span key={j} className="badge bg-primary me-1">{tag}</span>
                    ))}
                  </div>
                  <a href="/" className="btn btn-outline-primary btn-portfolio">
                    <i className="bi bi-eye me-2"></i>Voir le projet
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;