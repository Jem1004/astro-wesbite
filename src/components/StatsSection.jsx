import React from 'react';
import './StatsSection.css';

const StatsSection = () => {
  const stats = [
    {
      containerId: 'capture_3ty9qw',
      itemId: 'capture_skbhvx',
      iconId: 'capture_i19dwf',
      icon: 'bi bi-emoji-smile color-blue flex-shrink-0',
      color: '#4154f5',
      valueId: 'capture_50i2kb',
      value: 597,
      labelId: 'capture_bmwht8',
      label: 'Happy Clients'
    },
    {
      containerId: 'capture_59c7c',
      itemId: 'capture_b8d0xt',
      iconId: 'capture_jwn79m',
      icon: 'bi bi-journal-richtext color-orange flex-shrink-0',
      color: '#ee6c20',
      valueId: 'capture_51wkhp',
      value: 18,
      labelId: 'capture_mikgji',
      label: 'Projects'
    },
    {
      containerId: 'capture_h7hmb3',
      itemId: 'capture_nlxyt4',
      iconId: 'capture_evny6g',
      icon: 'bi bi-headset color-green flex-shrink-0',
      color: '#15be56',
      valueId: 'capture_l1cezb',
      value: 24,
      labelId: 'capture_b2v1gx',
      label: 'Hours Of Support'
    },
    {
      containerId: 'capture_l6p89b',
      itemId: 'capture_wkscbu',
      iconId: 'capture_qfdp9x',
      icon: 'bi bi-people color-pink flex-shrink-0',
      color: '#bb0852',
      valueId: 'capture_j5ebcl',
      value: 15,
      labelId: 'capture_6n8682',
      label: 'Hard Workers'
    }
  ];

  return (
    <section id="capture_w2b2rr" className="stats section">
      <div className="container aos-init aos-animate" data-aos="fade-up" data-aos-delay="100" id="capture_jo5p5k">
        <div className="row gy-4" id="capture_6u4rpo">
          {stats.map((stat, index) => (
            <div key={stat.containerId} className="col-lg-3 col-md-6" id={stat.containerId}>
              <div className="stats-item d-flex align-items-center w-100 h-100" id={stat.itemId}>
                <i className={stat.icon} style={{ color: stat.color }} id={stat.iconId}></i>
                <div>
                  <span
                    data-purecounter-start="0"
                    data-purecounter-end={stat.value}
                    data-purecounter-duration="0"
                    className="purecounter"
                    id={stat.valueId}
                  >
                    {stat.value}
                  </span>
                  <p id={stat.labelId}>{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;