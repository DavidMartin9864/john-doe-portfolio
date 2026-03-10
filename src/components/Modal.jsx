import React, { useEffect, useState } from 'react';

function GitHubModal() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://api.github.com/users/octocat')
      .then(res => res.json())
      .then(data => {
        setProfile(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <div
      className="modal fade"
      id="githubModal"
      tabIndex="-1"
      aria-labelledby="githubModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content modal-github">

          <div className="modal-header bg-dark text-white">
            <h5 className="modal-title" id="githubModalLabel">
              <i className="bi bi-github me-2"></i>Profil GitHub
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Fermer"
            ></button>
          </div>

          <div className="modal-body">
            {loading && (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Chargement...</span>
                </div>
              </div>
            )}
            {error && (
              <p className="text-danger text-center">Impossible de charger le profil GitHub.</p>
            )}
            {profile && !loading && (
              <div>
                <div className="d-flex align-items-center mb-4">
                  <img src={profile.avatar_url} alt={profile.login} className="me-3" />
                  <div>
                    <h5 className="mb-0">{profile.name || profile.login}</h5>
                    <small className="text-muted">@{profile.login}</small>
                    {profile.bio && <p className="mb-0 mt-1">{profile.bio}</p>}
                  </div>
                </div>
                <div className="row g-3">
                  <div className="col-4">
                    <div className="github-stat">
                      <strong>{profile.public_repos}</strong>
                      <span>Repos</span>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="github-stat">
                      <strong>{profile.followers}</strong>
                      <span>Abonnés</span>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="github-stat">
                      <strong>{profile.following}</strong>
                      <span>Abonnements</span>
                    </div>
                  </div>
                </div>
                {profile.location && (
                  <p className="mt-3 mb-0">
                    <i className="bi bi-geo-alt-fill text-primary me-2"></i>{profile.location}
                  </p>
                )}
                {profile.blog && (
                  <p className="mt-2 mb-0">
                    <i className="bi bi-link-45deg text-primary me-2"></i>
                    <a href={profile.blog} target="_blank" rel="noreferrer">{profile.blog}</a>
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <a
              href={profile ? "https://github.com/" + profile.login : 'https://github.com'}
              target="_blank"
              rel="noreferrer nofollow"
              className="btn btn-dark"
            >
              <i className="bi bi-github me-2"></i>Voir le profil
            </a>
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
              Fermer
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default GitHubModal;
