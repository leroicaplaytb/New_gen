import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = '$ NEW_GEN - Cybersécurité Éthique et Protection';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="matrix-bg"></div>
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="terminal-prompt">{displayText}</span>
            <span className="cursor">|</span>
          </h1>
          <p className="hero-subtitle">
            Nous combattons les menaces numériques pour protéger les citoyens
          </p>
          <p className="hero-description">
            Hackers éthiques | Cybersécurité | Protection contre les criminel en ligne
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">En Savoir Plus</button>
            <button className="btn btn-secondary">Nous Contacter</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <h3>100+</h3>
            <p>Menaces Déjouées</p>
          </div>
          <div className="stat">
            <h3>50+</h3>
            <p>Enquêtes Résolues</p>
          </div>
          <div className="stat">
            <h3>24/7</h3>
            <p>Monitoring Actif</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
