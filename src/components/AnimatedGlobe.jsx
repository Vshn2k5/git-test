import React, { useCallback } from 'react';
import ThreeCanvas from './ThreeCanvas';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';
import * as THREE from 'three';
import { gsap } from 'gsap';

/**
 * AnimatedGlobe – renders a low‑poly Earth with markers for match locations.
 * Uses Three.js with GLTF model and GSAP for a slow continuous rotation.
 */
const AnimatedGlobe = () => {
  const setup = useCallback(({ scene, camera, renderer }) => {
    // Load DRACO‑compressed globe model
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/'); // path to decoder files (served from public)
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);
    loader.load('/assets/3d/globe.glb', (gltf) => {
      const globe = gltf.scene;
      globe.scale.set(2, 2, 2);
      scene.add(globe);

      // Add simple marker geometry (small spheres) at random positions – replace with real data later
      const markerMaterial = new THREE.MeshStandardMaterial({ color: 0x00bfff, emissive: 0x0044ff });
      const markerGeometry = new THREE.SphereGeometry(0.05, 8, 8);
      for (let i = 0; i < 20; i++) {
        const marker = new THREE.Mesh(markerGeometry, markerMaterial);
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = 2 * Math.PI * Math.random();
        const radius = 1.01; // just above surface
        marker.position.set(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        );
        scene.add(marker);
      }
    });

    // Simple ambient + directional light
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const dir = new THREE.DirectionalLight(0xffffff, 0.8);
    dir.position.set(5, 5, 5);
    scene.add(dir);

    // GSAP rotation loop – respects prefers-reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      gsap.to(scene.rotation, { y: Math.PI * 2, duration: 30, repeat: -1, ease: 'none' });
    }
  }, []);

  return (
    <div className="relative w-full h-full">
      <ThreeCanvas setup={setup} />
    </div>
  );
};

export default AnimatedGlobe;
