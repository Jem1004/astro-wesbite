import React from 'react';
import Header from './Header';

const Example = () => {
  return (
    <div style={{ minHeight: '200vh', paddingTop: '100px' }}>
      <Header />

      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <section id="hero" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f9fa' }}>
          <h1>Hero Section</h1>
          <p>Scroll down to see the navigation in action!</p>
        </section>

        <section id="services" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#e9ecef' }}>
          <h1>Services Section</h1>
        </section>
      </main>
    </div>
  );
};

export default Example;