import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({
    nom: '', email: '', telephone: '', sujet: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ nom: '', email: '', telephone: '', sujet: '', message: '' });
  };

  return (
    <section>
      <div className="container">
        <h1 className="text-center mb-2">Contact</h1>
        <p className="text-center text-muted mb-5">N'hésitez pas à me contacter</p>

        <div className="row gy-5">
          {/* Formulaire */}
          <div className="col-12 col-lg-7">
            {submitted && (
              <div className="alert alert-success alert-dismissible fade show" role="alert">
                <strong>Message envoyé !</strong> Je vous répondrai dans les plus brefs délais.
                <button type="button" className="btn-close" onClick={() => setSubmitted(false)}></button>
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="nom" className="form-label fw-semibold">Nom *</label>
                  <input
                    type="text"
                    className="form-control"
                    id="nom"
                    name="nom"
                    value={form.nom}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="email" className="form-label fw-semibold">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.fr"
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="telephone" className="form-label fw-semibold">Téléphone *</label>
                  <input
                    type="tel"
                    className="form-control"
                    id="telephone"
                    name="telephone"
                    value={form.telephone}
                    onChange={handleChange}
                    required
                    placeholder="+33 6 XX XX XX XX"
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="sujet" className="form-label fw-semibold">Sujet *</label>
                  <input
                    type="text"
                    className="form-control"
                    id="sujet"
                    name="sujet"
                    value={form.sujet}
                    onChange={handleChange}
                    required
                    placeholder="Sujet de votre message"
                  />
                </div>
                <div className="col-12">
                  <label htmlFor="message" className="form-label fw-semibold">Message *</label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="6"
                    value={form.message}
                    onChange={handleChange}
                    required
                    placeholder="Votre message..."
                  ></textarea>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary px-5">
                    <i className="bi bi-send me-2"></i>Envoyer
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Coordonnées */}
          <div className="col-12 col-lg-5">
            <div className="contact-info">
              <h4 className="mb-4">Mes coordonnées</h4>
              <p><i className="bi bi-geo-alt-fill"></i> 12 rue de la Paix, 75001 Paris</p>
              <p><i className="bi bi-telephone-fill"></i> +33 6 12 34 56 78</p>
              <p><i className="bi bi-envelope-fill"></i> john.doe@email.fr</p>
            </div>
            {/* Google Maps */}
            <div className="mt-4 rounded overflow-hidden shadow-sm">
              <iframe
                title="Localisation de John Doe sur Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.142047745679!2d2.3316!3d48.8698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e18a78a22f9%3A0x2c87f3c09d1c0bef!2sPlace%20Vend%C3%B4me%2C%2075001%20Paris!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;