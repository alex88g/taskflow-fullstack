// src/effects/Moon.tsx

import { useEffect, useRef } from "react";
import * as THREE from "three";

function createRenderer(mount: HTMLDivElement) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(250, 250);
  renderer.setPixelRatio(window.devicePixelRatio * 1.5);
  mount.appendChild(renderer.domElement);
  return renderer;
}

function loadMoonTextures() {
  const loader = new THREE.TextureLoader();

  const diffuse = loader.load("/src/pictures/png/moon_8k.jpg");
  const normal = loader.load("/src/pictures/png/moon_normal.jpg");
  const height = loader.load("/src/pictures/png/moon_height.jpg");
  const ao = loader.load("/src/pictures/png/moon_ao.jpg");

  diffuse.colorSpace = THREE.SRGBColorSpace;

  return { diffuse, normal, height, ao };
}

function createMoonMesh(textures: ReturnType<typeof loadMoonTextures>) {
  const geometry = new THREE.SphereGeometry(1, 256, 256);
  geometry.attributes.uv2 = geometry.attributes.uv;

  const material = new THREE.MeshStandardMaterial({
    map: textures.diffuse,
    normalMap: textures.normal,
    displacementMap: textures.height,
    displacementScale: 0.04,
    aoMap: textures.ao,
    roughness: 1,
    metalness: 0,
  });

  return { mesh: new THREE.Mesh(geometry, material), geometry, material };
}

function createPhaseSphere() {
  const phaseMaterial = new THREE.ShaderMaterial({
    uniforms: { phase: { value: 0.0 } },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float phase;
      void main() {
        float x = (vUv.x - 0.5) * 2.0;
        float mask = smoothstep(phase - 0.5, phase + 0.5, x);
        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0 - mask);
      }
    `,
    transparent: true,
  });

  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.01, 128, 128),
    phaseMaterial
  );

  return { sphere, phaseMaterial };
}

function attachMouseLighting(light: THREE.DirectionalLight) {
  const handler = (ev: MouseEvent) => {
    const x = (ev.clientX / window.innerWidth) * 2 - 1;
    const y = -(ev.clientY / window.innerHeight) * 2 + 1;

    light.position.set(x * 4, y * 3, 4);
  };

  window.addEventListener("mousemove", handler);
  return () => window.removeEventListener("mousemove", handler);
}

// -----------------------------
// React Component
// -----------------------------
export function Moon() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
    camera.position.z = 3;

    const renderer = createRenderer(mount);

    // Load textures & build moon mesh
    const textures = loadMoonTextures();
    const { mesh: moon, geometry, material } = createMoonMesh(textures);
    scene.add(moon);

    // Lights
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.1);
    mainLight.position.set(4, 2, 3);
    scene.add(mainLight);

    const cleanupMouse = attachMouseLighting(mainLight);

    scene.add(new THREE.AmbientLight(0xffffff, 0.25));

    // Moon phase sphere
    const { sphere: phaseSphere, phaseMaterial } = createPhaseSphere();
    scene.add(phaseSphere);

    // Animation loop
    let raf = 0;
    let time = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);

      moon.rotation.y += 0.0025;
      time += 0.0005;
      phaseMaterial.uniforms.phase.value = (Math.sin(time) + 1) / 2;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(raf);
      cleanupMouse();

      // DOM cleanup
      if (renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }

      renderer.dispose();
      geometry.dispose();
      material.dispose();
      phaseMaterial.dispose();

      textures.diffuse.dispose();
      textures.normal.dispose();
      textures.height.dispose();
      textures.ao.dispose();
    };
  }, []);

  return (
    <div className="moon-wrapper">
      <div ref={mountRef} className="moon-3d-wrapper"></div>
    </div>
  );
}
