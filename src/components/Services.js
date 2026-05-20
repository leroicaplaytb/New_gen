import React from 'react';
import './Services.css';
import { FaShieldAlt, FaSearchPlus, FaUserSecret, FaLock } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaShieldAlt />,
      title: 'Analyse de Menaces',
      description: 'Identification et analyse des menaces cybernétiques en temps réel pour une protection proactive.'
    },
    {
      icon: <FaSearchPlus />,
      title: 'Investigation Numérique',
      description: 'Enquêtes approfondies sur les crimes en ligne avec traçabilité complète et rapports détaillés.'
    },
    {
      icon: <FaUserSecret />,
      title: 'Traque de Criminels',
      description: 'Localisation et neutralisation des cybercriminels, pédophiles et violeurs en ligne.'
    },
    {
      icon: <FaLock />,
      title: 'Sécurisation Système',
      description: 'Audit de sécurité et renforcement des infrastructures informatiques contre les attaques.'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <h2 className="section-title">NOS SERVICES</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
