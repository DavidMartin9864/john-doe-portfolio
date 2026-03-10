import React from 'react';

function MentionsLegales() {
  return (
    <section>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 className="text-center mb-5">Mentions Legales</h1>
        <div className="accordion" id="mentionsAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#editeur">
                Editeur du site
              </button>
            </h2>
            <div id="editeur" className="accordion-collapse collapse show" data-bs-parent="#mentionsAccordion">
              <div className="accordion-body">
                <p><strong>Nom :</strong> John Doe</p>
                <p><strong>Adresse :</strong> 12 rue de la Paix, 75001 Paris</p>
                <p><strong>Telephone :</strong> +33 6 12 34 56 78</p>
                <p><strong>Email :</strong> john.doe@email.fr</p>
                <p><strong>Responsable de publication :</strong> John Doe</p>
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#hebergeur">
                Hebergeur du site
              </button>
            </h2>
            <div id="hebergeur" className="accordion-collapse collapse" data-bs-parent="#mentionsAccordion">
              <div className="accordion-body">
                <p><strong>Hebergeur :</strong> GitHub Pages</p>
                <p><strong>Site web :</strong> <a href="https://pages.github.com" target="_blank" rel="noreferrer">pages.github.com</a></p>
                <p>Le site est heberge gratuitement via la plateforme GitHub Pages.</p>
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#credits">
                Credits
              </button>
            </h2>
            <div id="credits" className="accordion-collapse collapse" data-bs-parent="#mentionsAccordion">
              <div className="accordion-body">
                <p><strong>Images :</strong> <a href="https://pixabay.com" target="_blank" rel="noreferrer nofollow">Pixabay</a> et <a href="https://unsplash.com" target="_blank" rel="noreferrer nofollow">Unsplash</a></p>
                <p><strong>Favicon :</strong> <a href="https://www.flaticon.com" target="_blank" rel="noreferrer nofollow">Flaticon</a></p>
                <p><strong>Framework CSS :</strong> <a href="https://getbootstrap.com" target="_blank" rel="noreferrer">Bootstrap 5</a></p>
                <p><strong>Icones :</strong> <a href="https://icons.getbootstrap.com" target="_blank" rel="noreferrer">Bootstrap Icons</a></p>
                <p><strong>Police :</strong> Nunito Sans via <a href="https://fonts.google.com" target="_blank" rel="noreferrer">Google Fonts</a></p>
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#donnees">
                Protection des donnees personnelles
              </button>
            </h2>
            <div id="donnees" className="accordion-collapse collapse" data-bs-parent="#mentionsAccordion">
              <div className="accordion-body">
                <p>Ce site ne collecte aucune donnee personnelle sans votre consentement explicite.</p>
                <p>Conformement au RGPD, vous disposez d'un droit d'acces, de rectification et de suppression. Contact : john.doe@email.fr</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MentionsLegales;