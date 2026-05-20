import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="section-title">À PROPOS DE NEW_GEN</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              New_gen est une équipe de cybersécurité éthique composée de hackers bienveillants et de chercheurs en sécurité informatique.
            </p>
            <p>
              Notre mission est simple mais puissante : protéger les citoyens contre les menaces numériques en travaillant aux côtés des autorités. Nous nous spécialisons dans la détection et la neutralisation des criminels en ligne, notamment ceux qui ciblent les enfants et les personnes vulnérables.
            </p>
            <p>
              Nous croyons que la technologie peut être une force du bien. Avec des compétences pointues en hacking éthique, nous aidons les forces de l'ordre à résoudre des crimes numériques et à protéger les innocents.
            </p>
            <div className="values">
              <div className="value-item">
                <span className="value-icon">🛡️</span>
                <h3>Protection</h3>
                <p>Défendre les citoyens contre les menaces</p>
              </div>
              <div className="value-item">
                <span className="value-icon">⚖️</span>
                <h3>Légalité</h3>
                <p>Respecter les lois et la justice</p>
              </div>
              <div className="value-item">
                <span className="value-icon">🎯</span>
                <h3>Excellence</h3>
                <p>Maîtriser l'art de la cybersécurité</p>
              </div>
            </div>
          </div>
          <div className="about-visual">
            <div className="code-block">
              <div className="code-header">$ New_gen.sh</div>
              <div className="code-line"><span className="keyword">function</span> <span className="function">protectCitizens</span>() {</div>
              <div className="code-line">  <span className="keyword">while</span> (threats.exist()) {</div>
              <div className="code-line">    <span className="function">detectThreat</span>();</div>
              <div className="code-line">    <span className="function">neutralizeTarget</span>();</div>
              <div className="code-line">    <span className="function">reportToPolice</span>();</div>
              <div className="code-line">  }</div>
              <div className="code-line">}</div>
              <div className="code-line"></div>
              <div className="code-line"><span className="comment">// Mission: Sauver des vies</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
