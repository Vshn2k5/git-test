import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Globe from 'react-globe.gl';
import { motion, AnimatePresence } from 'framer-motion';
import { getStadiums } from '../data/api';
import './Home.css';

export default function Home() {
  const globeRef = useRef();
  const [stadiums, setStadiums] = useState([]);
  const [hoveredStadium, setHoveredStadium] = useState(null);
  const [globeReady, setGlobeReady] = useState(false);
  const [timeContext, setTimeContext] = useState('morning'); // morning, matchday, evening, nogames

  // Determine time context based on current time
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) setTimeContext('morning');
    else if (hour >= 12 && hour < 18) setTimeContext('matchday');
    else if (hour >= 18 && hour < 23) setTimeContext('evening');
    else setTimeContext('nogames');
  }, []);

  useEffect(() => {
    getStadiums().then(data => {
      const formatted = data.map(s => ({
        lat: s.lat || (s.country === 'USA' ? 39.8 : s.country === 'Mexico' ? 23.6 : 56.1), // Fallbacks if lat/lng missing
        lng: s.lng || (s.country === 'USA' ? -98.5 : s.country === 'Mexico' ? -102.5 : -106.3),
        name: s.name,
        city: s.city,
        capacity: s.capacity,
        color: '#00f0ff'
      }));
      // Let's add some mock coordinates for the cities if they aren't in JSON
      const cityCoords = {
        'New York/New Jersey': {lat: 40.8136, lng: -74.0745},
        'Dallas': {lat: 32.7473, lng: -97.0945},
        'Los Angeles': {lat: 33.9535, lng: -118.3390},
        'Mexico City': {lat: 19.3029, lng: -99.1505},
        'Toronto': {lat: 43.6332, lng: -79.4186},
        'Miami': {lat: 25.9580, lng: -80.2389},
        'Atlanta': {lat: 33.7550, lng: -84.4000},
        'Vancouver': {lat: 49.2768, lng: -123.1120},
        'Guadalajara': {lat: 20.6817, lng: -103.4627},
        'Monterrey': {lat: 25.6667, lng: -100.2267},
        'Seattle': {lat: 47.5952, lng: -122.3316},
        'San Francisco Bay Area': {lat: 37.4032, lng: -121.9698},
        'Boston': {lat: 42.0909, lng: -71.2643},
        'Philadelphia': {lat: 39.9012, lng: -75.1675},
        'Houston': {lat: 29.6847, lng: -95.4107},
        'Kansas City': {lat: 39.0489, lng: -94.4839}
      };
      
      const enriched = data.map(s => ({
        ...s,
        lat: cityCoords[s.city]?.lat || 39.8,
        lng: cityCoords[s.city]?.lng || -98.5,
        color: '#00f0ff'
      }));
      setStadiums(enriched);
    });
  }, []);

  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 0.5;
      // Point camera to North America
      globeRef.current.pointOfView({ lat: 38, lng: -97, altitude: 1.5 }, 2000);
      setGlobeReady(true);
    }
  }, [globeRef.current]);

  const arcs = [
    { startLat: 19.3029, startLng: -99.1505, endLat: 40.8136, endLng: -74.0745, color: '#ffcf54' }, // CDMX to NY
    { startLat: 33.9535, startLng: -118.3390, endLat: 43.6332, endLng: -79.4186, color: '#00f0ff' }, // LA to Toronto
  ];

  const getDynamicHeadline = () => {
    switch(timeContext) {
      case 'morning': return "TODAY's BATTLES";
      case 'matchday': return "LIVE MATCH FOCUS";
      case 'evening': return "DAY IN REVIEW";
      case 'nogames': return "THE ROAD TO GLORY";
      default: return "THE WORLD IS WATCHING";
    }
  };

  return (
    <div className="home-page-3d" id="home-page">
      <div className="globe-container">
        <Globe
          ref={globeRef}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundColor="rgba(0,0,0,0)"
          
          pointsData={stadiums}
          pointLat="lat"
          pointLng="lng"
          pointColor="color"
          pointAltitude={0.05}
          pointRadius={0.5}
          pointsMerge={false}
          
          ringsData={stadiums}
          ringLat="lat"
          ringLng="lng"
          ringColor={() => '#00f0ff'}
          ringMaxRadius={2}
          ringPropagationSpeed={3}
          ringRepeatPeriod={1000}
          
          arcsData={arcs}
          arcStartLat="startLat"
          arcStartLng="startLng"
          arcEndLat="endLat"
          arcEndLng="endLng"
          arcColor="color"
          arcDashLength={0.4}
          arcDashGap={4}
          arcDashInitialGap={() => Math.random() * 5}
          arcDashAnimateTime={2000}
          
          onPointHover={setHoveredStadium}
        />
      </div>

      <div className="home-overlay">
        <div className="scanlines" />
        <motion.div 
          className="hero-cinematic"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="status-badge">
            <span className="live-dot"></span>
            {getDynamicHeadline()}
          </div>
          
          <h1 className="hero-cinematic__title text-gradient">
            <span className="title-world">WORLD CUP</span>
            <span className="title-year">2026</span>
          </h1>
          
          <div className="hero-cinematic__stats">
            <div className="stat-glitch">
              <span className="stat-val">48</span>
              <span className="stat-lbl">NATIONS</span>
            </div>
            <div className="stat-glitch">
              <span className="stat-val">104</span>
              <span className="stat-lbl">MATCHES</span>
            </div>
            <div className="stat-glitch">
              <span className="stat-val">16</span>
              <span className="stat-lbl">HOST CITIES</span>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {hoveredStadium && (
            <motion.div 
              className="stadium-tooltip glass-panel"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              style={{
                position: 'absolute',
                top: '20%',
                right: '10%'
              }}
            >
              <h3>{hoveredStadium.name}</h3>
              <p>{hoveredStadium.city}</p>
              <div className="tooltip-capacity">
                CAPACITY: {(hoveredStadium.capacity / 1000).toFixed(1)}K
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          className="action-menu"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <Link to="/analytics" className="action-btn holographic-glow">
            <span className="action-btn__icon">🗺️</span>
            <div className="action-btn__text">
              <span className="title">Analytics Hub</span>
              <span className="subtitle">Match insights</span>
            </div>
          </Link>
          
          <Link to="/matches" className="action-btn holographic-glow">
            <span className="action-btn__icon">⚔️</span>
            <div className="action-btn__text">
              <span className="title">Match Center</span>
              <span className="subtitle">Live & Upcoming</span>
            </div>
          </Link>
        </motion.div>
      </div>
      
      {/* Decorative scanline overlay */}
      <div className="scanlines"></div>
    </div>
  );
}
