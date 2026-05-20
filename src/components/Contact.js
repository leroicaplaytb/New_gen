import React from 'react';
import './Contact.css';
import { FaEnvelope, FaDiscord, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2 className="section-title">NOUS CONTACTER</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Parlons de cybersécurité</h3>
            <p>Vous avez une menace à signaler? Des questions sur nos services? Contactez-nous!</p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon"><FaDiscord /></div>
                <div className="method-content">
                  <h4>Discord</h4>
                  <p>Rejoins notre communauté Discord</p>
                  <a href="#" target="_blank" rel="noopener noreferrer">Clique ici</a>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="method-icon"><FaEnvelope /></div>
                <div className="method-content">
                  <h4>Email</h4>
                  <p>Contacte-nous par email</p>
                  <a href="mailto:contact@newgen.cyber">contact@newgen.cyber</a>
                </div>
              </div>
              
              <div className="contact-method">
                <div className="method-icon"><FaGithub /></div>
                <div className="method-content">
                  <h4>GitHub</h4>
                  <p>Retrouve nos projets</p>
                  <a href="#" target="_blank" rel="noopener noreferrer">Nos repos</a>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder="Ton nom" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Ton email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Ton message..." rows="6" required></textarea>
            </div>
            <button type="submit" className="form-submit">ENVOYER</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
