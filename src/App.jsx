import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ValuesSection from './components/ValuesSection';
import StatsSection from './components/StatsSection';
import FeaturesSection from './components/FeaturesSection';

function App() {
  return (
    <div className="App">
      <Header />

      <main className="main-content">
        <HeroSection />
        <ValuesSection />
        <StatsSection />
        <FeaturesSection />

        <section id="services" className="services-section">
          <div className="container">
            <h2>Our Services</h2>
            <div className="services-grid">
              <div className="service-card">
                <i className="bi bi-laptop service-icon"></i>
                <h3>Web Development</h3>
                <p>Custom web applications built with modern technologies</p>
              </div>
              <div className="service-card">
                <i className="bi bi-phone service-icon"></i>
                <h3>Mobile Apps</h3>
                <p>Native and cross-platform mobile applications</p>
              </div>
              <div className="service-card">
                <i className="bi bi-cloud service-icon"></i>
                <h3>Cloud Solutions</h3>
                <p>Scalable cloud infrastructure and migration services</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;