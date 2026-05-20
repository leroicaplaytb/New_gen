import React from 'react';
import './Team.css';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Team = () => {
  return (
    <section className="team" id="team">
      <div className="team-container">
        <h2 className="section-title">NOTRE ÉQUIPE</h2>
        <div className="team-info">
          <p className="team-description">
            NEW_GEN est composée de hackers éthiques passionnés et de professionnels de la cybersécurité dédiés à la protection des citoyens.
          </p>
          <div className="team-highlights">
            <div className="highlight">
              <h3>🎯 Mission</h3>
              <p>Combattre les menaces numériques et les criminels en ligne</p>
            </div>
            <div className="highlight">
              <h3>👥 Collectif</h3>
              <p>Groupe de hackers éthiques et cybersécuritaires passionnés</p>
            </div>
            <div className="highlight">
              <h3>⚡ Force</h3>
              <p>Expertise technique et engagement moral inébranlable</p>
            </div>
          </div>
          <div className="team-contact-section">
            <h3 className="contact-title">📢 REJOINS-NOUS</h3>
            <p className="contact-description">
              Intéressé par nos actions? Veux rejoindre une team de hackers éthiques?
            </p>
            <div className="contact-box">
              <p className="contact-label">🔗 Lien de l'équipe:</p>
              <a href="#" className="discord-link" target="_blank" rel="noopener noreferrer">
                <input type="text" placeholder="Mets ton lien Discord ici" className="contact-input" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
