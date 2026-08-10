/* ==========================================================================
   ORBIT — Earth Object
   Procedural shader Earth (continents generated with noise) so the template
   ships with zero binary texture dependencies. Swap in real day/night/spec
   maps later by replacing the uniforms in createEarth() — see docs/03.
   ========================================================================== */

import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform vec3 uSunDirection;
  uniform vec3 uOceanColor;
  uniform vec3 uLandColor;
  uniform vec3 uNightGlow;

  // Simple 3D hash noise for procedural continents
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }

  void main() {
    vec3 n = normalize(vNormal);
    float light = max(dot(n, normalize(uSunDirection)), 0.0);

    float continent = noise(vPosition * 1.6) * 0.6 + noise(vPosition * 3.2) * 0.3 + noise(vPosition * 6.0) * 0.1;
    float landMask = smoothstep(0.52, 0.58, continent);

    vec3 surface = mix(uOceanColor, uLandColor, landMask);
    vec3 dayColor = surface * (0.25 + light * 0.9);

    float nightMask = smoothstep(0.05, -0.05, light);
    vec3 nightColor = uNightGlow * landMask * nightMask * 0.8;

    vec3 finalColor = dayColor + nightColor;
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragment = /* glsl */ `
  varying vec3 vNormal;
  uniform vec3 uGlowColor;
  void main() {
    float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
    gl_FragColor = vec4(uGlowColor, 1.0) * intensity;
  }
`;

export function createEarth() {
  const group = new THREE.Group();

  const earthGeometry = new THREE.SphereGeometry(5, 64, 64);
  const earthMaterial = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uSunDirection: { value: new THREE.Vector3(1, 0.3, 1) },
      uOceanColor: { value: new THREE.Color('#0d1b2a') },
      uLandColor: { value: new THREE.Color('#8a7a4a') },
      uNightGlow: { value: new THREE.Color('#d4af37') },
    },
  });
  const earth = new THREE.Mesh(earthGeometry, earthMaterial);
  group.add(earth);

  const atmosphereGeometry = new THREE.SphereGeometry(5.25, 64, 64);
  const atmosphereMaterial = new THREE.ShaderMaterial({
    vertexShader: atmosphereVertex,
    fragmentShader: atmosphereFragment,
    uniforms: { uGlowColor: { value: new THREE.Color('#00bbf9') } },
    transparent: true,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
  });
  const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
  group.add(atmosphere);

  // Three audience-tagged orbital rings. Each maps to one of the three
  // professional paths on the homepage (see audience-selector.js). They
  // sit dim by default and animate toward a highlighted state when their
  // audience is selected — this is the 3D scene actually responding to
  // the product's core "one platform, three audiences" idea, not just
  // decoration.
  const ringConfigs = [
    { radius: 6.4, color: 0x00f5d4, audience: 'journalist' }, // cyan — News/Blogger path
    { radius: 7.0, color: 0xd4af37, audience: 'educator' },   // gold — EdTech path
    { radius: 7.6, color: 0xf15bb5, audience: 'agency' },     // pink — Agency/Startup path
  ];

  const rings = {};
  for (const cfg of ringConfigs) {
    const ringGeo = new THREE.RingGeometry(cfg.radius, cfg.radius + 0.02, 128);
    const ringMat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.5;
    ring.rotation.y = Math.random() * Math.PI;
    ring.userData.targetOpacity = 0.12;
    ring.userData.baseScale = 1;
    group.add(ring);
    rings[cfg.audience] = ring;
  }

  /** Smoothly highlight one audience's ring and dim the others. Pass null
   *  to return every ring to its resting/dim state. */
  function setAudienceFocus(audience) {
    for (const key in rings) {
      rings[key].userData.targetOpacity = key === audience ? 0.85 : 0.08;
    }
  }

  function update(delta) {
    earth.rotation.y += delta * 0.03;
    for (const key in rings) {
      const ring = rings[key];
      ring.material.opacity += (ring.userData.targetOpacity - ring.material.opacity) * Math.min(delta * 3, 1);
    }
  }

  return { group, earth, atmosphere, rings, setAudienceFocus, update };
}
