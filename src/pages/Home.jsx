import React from 'react';
import GitHubModal from '../components/Modal';

const skills = [
  { name: 'HTML / CSS', level: 90 },
  { name: 'JavaScript', level: 80 },
  { name: 'React.js', level: 75 },
  { name: 'Bootstrap', level: 85 },
  { name: 'PHP / MySQL', level: 70 },
  { name: 'Git / GitHub', level: 80 },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <div className="hero-section">
        <div className="text-center px-3">
          <h1>John Doe</h1>
          <h2>Développeur Web Full Stack</h2>
          <button
            className="btn btn-primary btn-lg px-5"
            data-bs-toggle="modal"
            data-bs-target="#githubModal"
          >
            En savoir plus
          </button>
        </div>
      </div>

      {/* Modale GitHub */}
      <GitHubModal />

      {/* À propos */}
      <section className="bg-white">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-12 col-md-4 text-center">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
                alt="Photo de John Doe, développeur web"
                className="img-fluid rounded-circle shadow"
                style={{ maxWidth: '250px' }}
              />
            </div>
            <div className="col-12 col-md-8">
              <h2 className="mb-3">À propos de moi</h2>
              <p>
                Je m'appelle <strong>John Doe</strong>, développeur web en formation au CEF.
                Passionné par le développement front-end et back-end, je maîtrise HTML, CSS,
                JavaScript, React.js et PHP. Je suis actuellement à la recherche d'une
                <strong> alternance</strong> pour mettre en pratique mes compétences et continuer
                à progresser au sein d'une équipe dynamique.
              </p>
              <p>
                Curieux, rigoureux et autonome, j'aime relever des défis techniques et créer
                des expériences utilisateur fluides et accessibles.
              </p>

              {/* Compétences */}
              <div className="mt-4">
                <h3 className="h5 mb-3">Mes compétences</h3>
                {skills.map((skill, i) => (
                  <div key={i} className="mb-3">
                    <div className="skill-label">{skill.name}</div>
                    <div className="progress" style={{ height: '12px' }}>
                      <div
                        className="progress-bar bg-primary"
                        role="progressbar"
                        style={{ width: `${skill.level}%` }}
                        aria-valuenow={skill.level}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      >
                        {skill.level}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;