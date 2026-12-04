import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

/**
 * ThreeCanvas – a reusable wrapper that creates a Three.js scene, camera and renderer.
 * It accepts a `setup` callback where you can add objects, lights, and animations.
 * The canvas automatically resizes on window resize.
 */
const ThreeCanvas = ({ setup }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, canvas: canvasRef.current });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Call user‑provided setup to add objects, lights, etc.
    if (typeof setup === 'function') {
      setup({ scene, camera, renderer });
    }

    const handleResize = () => {
      const w = canvasRef.current.clientWidth;
      const h = canvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [setup]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

export default ThreeCanvas;
