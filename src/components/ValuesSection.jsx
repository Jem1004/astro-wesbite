import React from 'react';
import './ValuesSection.css';

const ValuesSection = () => {
  return (
    <section id="capture_e3gjyy" className="values section">
      {/* Section Title */}
      <div className="container section-title aos-init aos-animate" data-aos="fade-up" id="capture_71uh3s">
        <h2 id="capture_kwr794">Our Values</h2>
        <p id="capture_kojvaw">What we value most<br /><span id="capture_l4mft"></span></p>
      </div>

      {/* Values Cards */}
      <div className="container" id="capture_86tqf7">
        <div className="row gy-4" id="capture_lau9vy">
          <div className="col-lg-4 aos-init aos-animate" data-aos="fade-up" data-aos-delay="100" id="capture_gw1zez">
            <div className="card" id="capture_lx5g0w">
              <img src="/assets/img/values-1.png" className="img-fluid" alt="Solusi IT" id="capture_ytplvb" />
              <h3 id="capture_xkbq4w">Solusi IT Terintegrasi</h3>
              <p id="capture_fariyn">Menyediakan solusi IT yang lengkap dan terintegrasi, yang tidak hanya mencakup perangkat keras dan perangkat lunak, tetapi juga layanan pengadaan barang untuk berbagai kebutuhan.</p>
            </div>
          </div>

          <div className="col-lg-4 aos-init aos-animate" data-aos="fade-up" data-aos-delay="200" id="capture_s4xqgk">
            <div className="card" id="capture_oph3pe">
              <img src="/assets/img/values-2.png" className="img-fluid" alt="Pengiriman" id="capture_rrynwi" />
              <h3 id="capture_f2q70e">Pengiriman Cepat dan Tepat Waktu</h3>
              <p id="capture_z4te9i">Berkomitmen untuk memastikan pengiriman produk dan layanan dilakukan tepat waktu dan tanpa kendala.</p>
            </div>
          </div>

          <div className="col-lg-4 aos-init aos-animate" data-aos="fade-up" data-aos-delay="300" id="capture_sk5av4">
            <div className="card" id="capture_nld3ui">
              <img src="/assets/img/values-3.png" className="img-fluid" alt="Personalisasi" id="capture_4w9vrg" />
              <h3 id="capture_34jmvm">Personalisasi Layanan</h3>
              <p id="capture_ky3yo5">Memberikan layanan yang disesuaikan dengan kebutuhan anda berdasarkan produk, spesifikasi, dan anggaran yang anda tentukan. Kami memberikan fleksibilitas untuk memilih dan customisasi produk sesuai dengan kebutuhan.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;