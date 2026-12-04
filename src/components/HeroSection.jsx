import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CountdownWidget from './CountdownWidget';
import './HeroSection.css';

export default function HeroSection() {
  const heroRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    // Create floating particles
    const canvas = particlesRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();

    // Create particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '#D4AF37' : '#00BFFF',
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around
        if (p.x < 0) p.x = canvas.offsetWidth;
        if (p.x > canvas.offsetWidth) p.x = 0;
        if (p.y < 0) p.y = canvas.offsetHeight;
        if (p.y > canvas.offsetHeight) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      // Draw connections
      ctx.globalAlpha = 0.03;
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="hero" id="hero-section" ref={heroRef}>
      <canvas ref={particlesRef} className="hero__particles" />

      <div className="hero__glow hero__glow--gold" />
      <div className="hero__glow hero__glow--electric" />

      <div className="hero__content">
        <div className="hero__badge">
          <span className="badge badge-gold">🇺🇸 🇲🇽 🇨🇦 Host Nations</span>
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">FIFA World Cup</span>
          <span className="hero__title-year">2026</span>
        </h1>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value number">104</span>
            <span className="hero__stat-label">Matches</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value number">48</span>
            <span className="hero__stat-label">Nations</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value number">16</span>
            <span className="hero__stat-label">Host Cities</span>
          </div>
        </div>

        <CountdownWidget />

        <div className="hero__actions">
          <Link to="/matches" className="btn btn-primary" id="hero-cta-matches">
            Explore Matches
          </Link>
          <Link to="/teams" className="btn btn-secondary" id="hero-cta-teams">
            View Teams
          </Link>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span>Scroll to explore</span>
        <div className="hero__scroll-arrow" />
      </div>
    </section>
  );
}
