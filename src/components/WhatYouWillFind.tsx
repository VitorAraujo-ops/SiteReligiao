import { useEffect, useState, useRef } from 'react';

export default function WhatYouWillFind() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js';
    script.async = true;
    document.head.appendChild(script);

    const link1 = document.createElement('link');
    link1.rel = 'preload';
    link1.href = 'https://scripts.converteai.net/4481e09a-c968-4d46-b654-bbfe14652bb0/players/691a83de111bbf801ae85edb/v4/embed.html';
    document.head.appendChild(link1);

    const link2 = document.createElement('link');
    link2.rel = 'preload';
    link2.href = 'https://scripts.converteai.net/4481e09a-c968-4d46-b654-bbfe14652bb0/players/691a83de111bbf801ae85edb/v4/player.js';
    link2.as = 'script';
    document.head.appendChild(link2);

    const link3 = document.createElement('link');
    link3.rel = 'preload';
    link3.href = 'https://scripts.converteai.net/lib/js/smartplayer-wc/v4/smartplayer.js';
    link3.as = 'script';
    document.head.appendChild(link3);

    const link4 = document.createElement('link');
    link4.rel = 'preload';
    link4.href = 'https://cdn.converteai.net/4481e09a-c968-4d46-b654-bbfe14652bb0/691a83c9ab454535ff35b161/main.m3u8';
    link4.as = 'fetch';
    document.head.appendChild(link4);

    const link5 = document.createElement('link');
    link5.rel = 'dns-prefetch';
    link5.href = 'https://cdn.converteai.net';
    document.head.appendChild(link5);

    const link6 = document.createElement('link');
    link6.rel = 'dns-prefetch';
    link6.href = 'https://scripts.converteai.net';
    document.head.appendChild(link6);

    const link7 = document.createElement('link');
    link7.rel = 'dns-prefetch';
    link7.href = 'https://images.converteai.net';
    document.head.appendChild(link7);

    const link8 = document.createElement('link');
    link8.rel = 'dns-prefetch';
    link8.href = 'https://api.vturb.com.br';
    document.head.appendChild(link8);
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            O Que Você Vai<br />
            <span className="text-amber-300">Encontrar</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Conteúdos práticos e transformadores para sua jornada espiritual
          </p>
        </div>

        <div
          ref={containerRef}
          className={`relative max-w-4xl mx-auto transform transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="relative w-full rounded-3xl overflow-hidden border border-amber-400/30 shadow-2xl shadow-amber-400/20">
            <div id="ifr_691a83de111bbf801ae85edb_wrapper" style={{ margin: '0 auto', width: '100%' }}>
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }} id="ifr_691a83de111bbf801ae85edb_aspect">
                <iframe
                  frameBorder="0"
                  allowFullScreen
                  src="about:blank"
                  id="ifr_691a83de111bbf801ae85edb"
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  referrerPolicy="origin"
                  onLoad={function() {
                    this.onload = null;
                    this.src = 'https://scripts.converteai.net/4481e09a-c968-4d46-b654-bbfe14652bb0/players/691a83de111bbf801ae85edb/v4/embed.html' + (location.search || '?') + '&vl=' + encodeURIComponent(location.href);
                  }}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
