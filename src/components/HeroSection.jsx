import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-row">
          <div className="col-lg-6 order-2 order-lg-1 d-flex flex-column justify-content-center" id="capture_5w4ues">
            <h1 data-aos="fade-up" className="aos-init aos-animate" id="capture_5s8ha0">Layanan IT Terpadu untuk Efisiensi dan Produktivitas.</h1>
            <p data-aos="fade-up" data-aos-delay="100" className="aos-init aos-animate" id="capture_1vhifm">Dengan menggabungkan teknologi terbaru, layanan konsultasi, dan dukungan purna jual, kami memastikan bahwa setiap aspek saling terhubung dengan sempurna, memberikan pengalaman terbaik dan hasil yang maksimal.</p>
            <div className="d-flex flex-column flex-md-row aos-init aos-animate" data-aos="fade-up" data-aos-delay="200" id="capture_2h2n8x">
              <a href="tentang_kami.html" className="btn-get-started" id="capture_w20si2">Tentang Kami <i className="bi bi-arrow-right" id="capture_wki4u8"></i></a>
            </div>
            <div className="d-flex flex-column flex-md-row aos-init aos-animate" data-aos="fade-up" data-aos-delay="200" id="capture_e2h7fx">
              <img src="/assets/img/inproc.png" className="img-nw-siplh" alt="e-katalog" id="capture_o04oin" />
              <img src="/assets/img/siplah.png" className="img-nw-siplh" alt="SIPLAH" id="capture_pe3udg" />
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-inner">
              <img src="/assets/img/ASTRO HITAM.png" alt="IT Solutions" className="main-logo animated" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;