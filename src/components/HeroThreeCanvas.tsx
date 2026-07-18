import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // --- 1. INTERSECTION OBSERVER FOR MOBILE PERFORMANCE ---
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    // --- 2. SCENE & CAMERA SETUP ---
    const scene = new THREE.Scene();
    
    // Warm romantic twilight-sunset fog to blend with the background seamlessly
    scene.fog = new THREE.FogExp2('#F1A083', 0.045);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    // --- 3. RENDERER SETUP ---
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // --- 4. LIGHTING (STUDIO QUALITY SUNSET) ---
    // Soft warm peach-colored ambient light to bathe the scene in golden hour warmth
    const ambientLight = new THREE.AmbientLight('#FCE5D8', 1.6);
    scene.add(ambientLight);

    // Directional light representing a warm glowing sunset sun casting soft realistic shadows
    const sunLight = new THREE.DirectionalLight('#FF9F68', 2.8);
    sunLight.position.set(5, 10, 5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 25;
    sunLight.shadow.bias = -0.001;
    scene.add(sunLight);

    // Twilight mauve/magenta spot light to carve rich contrast contours on the clouds and birds
    const twilightSpot = new THREE.SpotLight('#8E5F7E', 3.5);
    twilightSpot.position.set(-8, 5, 5);
    twilightSpot.angle = Math.PI / 4;
    twilightSpot.penumbra = 0.8;
    scene.add(twilightSpot);

    // Fiery red-orange rim light from below/side to highlight feathers and cloud profiles brilliantly
    const rimLight = new THREE.PointLight('#FF5E36', 3.8, 20);
    rimLight.position.set(3, -5, 2);
    scene.add(rimLight);

    // --- 5. PROCEDURAL 3D ELEMENTS ---

    // 5a. Floating 3D Clouds (High-fidelity soft cumulus style)
    const clouds: Array<{
      group: THREE.Group;
      puffs: Array<{
        mesh: THREE.Mesh;
        basePos: THREE.Vector3;
        baseScale: THREE.Vector3;
        phase: number;
        speed: number;
      }>;
    }> = [];

    // Helper to procedurally deform sphere vertices for high-fidelity bumpy, fluffy cloud geometry
    const deformSphere = (geom: THREE.SphereGeometry, noiseIntensity: number = 0.22) => {
      const pos = geom.attributes.position;
      const tempV = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        tempV.fromBufferAttribute(pos, i);
        const normalDir = tempV.clone().normalize();
        
        // 3D mathematical sinusoidal noise for bumpy cloud look
        const noise = Math.sin(tempV.x * 2.5) * Math.cos(tempV.y * 2.5) * Math.sin(tempV.z * 2.5) * 0.14 +
                      Math.sin(tempV.x * 5.0) * Math.cos(tempV.y * 5.0) * Math.sin(tempV.z * 5.0) * 0.08 +
                      Math.cos(tempV.x * 9.0 + tempV.y * 9.0) * 0.03;
                      
        tempV.addScaledVector(normalDir, noise * noiseIntensity);
        pos.setXYZ(i, tempV.x, tempV.y, tempV.z);
      }
      geom.computeVertexNormals();
    };

    // High-fidelity soft volumetric Sunset Rose Clouds Material
    const cloudMaterialSunset = new THREE.MeshStandardMaterial({
      color: '#FF8B94', // Rich vibrant sunset rose-pink
      emissive: '#4A1C20', // Warm rose glow
      emissiveIntensity: 0.20,
      roughness: 0.85,
      metalness: 0.0,
      transparent: true,
      opacity: isMobile ? 0.84 : 0.90, // Soft, dreamy and luxurious
      depthWrite: false, // Perfect rendering order with zero sorting glitches
      side: THREE.FrontSide, // FrontSide only prevents internal self-intersection glitches & sorting artifacts
    });

    // High-fidelity soft volumetric Luminous Golden Clouds Material
    const cloudMaterialGold = new THREE.MeshStandardMaterial({
      color: '#FFAAA6', // Rich peach-golden amber
      emissive: '#422818', // Warm peach-amber glow
      emissiveIntensity: 0.24,
      roughness: 0.85,
      metalness: 0.0,
      transparent: true,
      opacity: isMobile ? 0.86 : 0.92, // Soft, dreamy and luxurious
      depthWrite: false, // Perfect rendering order with zero sorting glitches
      side: THREE.FrontSide, // FrontSide only prevents internal self-intersection glitches & sorting artifacts
    });

    // High-fidelity soft volumetric Lavender Violet Material
    const cloudMaterialViolet = new THREE.MeshStandardMaterial({
      color: '#D1BBFF', // Dreamy twilight lavender-violet
      emissive: '#251B42', // Rich twilight indigo glow
      emissiveIntensity: 0.28,
      roughness: 0.85,
      metalness: 0.0,
      transparent: true,
      opacity: isMobile ? 0.85 : 0.90, // Soft, dreamy and luxurious
      depthWrite: false, // Perfect rendering order with zero sorting glitches
      side: THREE.FrontSide, // FrontSide only prevents internal self-intersection glitches & sorting artifacts
    });

    // High-fidelity soft volumetric Rose Gold Material
    const cloudMaterialRose = new THREE.MeshStandardMaterial({
      color: '#FFB5E8', // Elegant glowing pastel magenta rose
      emissive: '#38162E', // Soft orchid pink glow
      emissiveIntensity: 0.22,
      roughness: 0.85,
      metalness: 0.0,
      transparent: true,
      opacity: isMobile ? 0.85 : 0.90, // Soft, dreamy and luxurious
      depthWrite: false, // Perfect rendering order with zero sorting glitches
      side: THREE.FrontSide, // FrontSide only prevents internal self-intersection glitches & sorting artifacts
    });

    // High-fidelity soft volumetric Sky Coral Material
    const cloudMaterialCoral = new THREE.MeshStandardMaterial({
      color: '#FFC6FF', // Vibrant cotton-candy pink-purple
      emissive: '#2F123A', // Deep magenta-plum glow
      emissiveIntensity: 0.24,
      roughness: 0.85,
      metalness: 0.0,
      transparent: true,
      opacity: isMobile ? 0.85 : 0.90, // Soft, dreamy and luxurious
      depthWrite: false, // Perfect rendering order with zero sorting glitches
      side: THREE.FrontSide, // FrontSide only prevents internal self-intersection glitches & sorting artifacts
    });

    const createCloud = (x: number, y: number, z: number, scale: number, material: THREE.Material) => {
      const cloudGroup = new THREE.Group();
      const cloudPuffsList: Array<{
        mesh: THREE.Mesh;
        basePos: THREE.Vector3;
        baseScale: THREE.Vector3;
        phase: number;
        speed: number;
      }> = [];

      // 1. Core large volume puff (Flattened to resemble realistic wind-sheared layers)
      const sphereSegments = isMobile ? 20 : 24; // 20 segments on mobile makes it beautifully smooth
      const coreGeom = new THREE.SphereGeometry(1.2, sphereSegments, sphereSegments);
      deformSphere(coreGeom, isMobile ? 0.22 : 0.28);
      const coreMesh = new THREE.Mesh(coreGeom, material);
      coreMesh.castShadow = !isMobile;
      coreMesh.receiveShadow = !isMobile;
      
      // Flatten the core mesh to look like a realistic wind-stretched cumulus/stratus cloud
      const coreScaleX = 1.8;
      const coreScaleY = 0.65;
      const coreScaleZ = 1.25;
      coreMesh.scale.set(coreScaleX, coreScaleY, coreScaleZ);
      
      cloudGroup.add(coreMesh);
      cloudPuffsList.push({
        mesh: coreMesh,
        basePos: new THREE.Vector3(0, 0, 0),
        baseScale: new THREE.Vector3(coreScaleX, coreScaleY, coreScaleZ),
        phase: Math.random() * Math.PI * 2,
        speed: 0.12 + Math.random() * 0.12,
      });

      // 2. Overlapping minor fractal puffs (stretched horizontally)
      const numPuffs = isMobile ? (8 + Math.floor(Math.random() * 4)) : (12 + Math.floor(Math.random() * 6));
      for (let i = 0; i < numPuffs; i++) {
        const radius = 0.4 + Math.random() * 0.7;
        const puffGeom = new THREE.SphereGeometry(radius, sphereSegments, sphereSegments);
        deformSphere(puffGeom, isMobile ? 0.18 : 0.24);
        const puffMesh = new THREE.Mesh(puffGeom, material);
        puffMesh.castShadow = !isMobile;
        puffMesh.receiveShadow = !isMobile;

        const angle = (i / numPuffs) * Math.PI * 2;
        const dist = 0.6 + Math.random() * 1.2;
        const xOffset = Math.cos(angle) * dist * 2.2; // Stretched further horizontally
        const yOffset = (Math.random() - 0.5) * 0.4; // Tighter vertical dispersion for elegance
        const zOffset = Math.sin(angle) * dist * 0.8;

        puffMesh.position.set(xOffset, yOffset, zOffset);

        // Stretch and flatten secondary puffs horizontally to resemble natural wind-sheared cumulus
        const scaleX = 1.4 + Math.random() * 0.8;
        const scaleY = 0.4 + Math.random() * 0.3;
        const scaleZ = 0.9 + Math.random() * 0.5;
        puffMesh.scale.set(scaleX, scaleY, scaleZ);

        cloudGroup.add(puffMesh);

        cloudPuffsList.push({
          mesh: puffMesh,
          basePos: new THREE.Vector3(xOffset, yOffset, zOffset),
          baseScale: new THREE.Vector3(scaleX, scaleY, scaleZ),
          phase: Math.random() * Math.PI * 2,
          speed: 0.15 + Math.random() * 0.2,
        });
      }

      cloudGroup.position.set(x, y, z);
      cloudGroup.scale.setScalar(scale);
      scene.add(cloudGroup);
      
      clouds.push({
        group: cloudGroup,
        puffs: cloudPuffsList,
      });
    };

    // Instantiate sunset clouds at varying depths and altitudes (gorgeous, deeply colored, and glowing on both desktop and mobile)
    const maxClouds = 18; // Keep all 18 clouds on both mobile and desktop!
    const cloudConfigs = [
      { x: -12, y: 4, z: -8, s: 2.2, m: cloudMaterialSunset },
      { x: 10, y: 5, z: -10, s: 2.5, m: cloudMaterialGold },
      { x: -8, y: -4, z: -6, s: 1.8, m: cloudMaterialViolet },
      { x: 12, y: -3, z: -12, s: 3.0, m: cloudMaterialRose },
      { x: 0, y: 6, z: -15, s: 4.0, m: cloudMaterialCoral },
      { x: -4, y: 3, z: -10, s: 1.9, m: cloudMaterialViolet },
      { x: 4, y: -5, z: -8, s: 2.1, m: cloudMaterialSunset },
      { x: -16, y: 6, z: -18, s: 4.5, m: cloudMaterialCoral },
      { x: 16, y: 5, z: -16, s: 4.0, m: cloudMaterialRose },
      { x: -14, y: -6, z: -15, s: 3.8, m: cloudMaterialSunset },
      { x: 14, y: -5, z: -14, s: 3.5, m: cloudMaterialGold },
      { x: -6, y: 8, z: -12, s: 3.0, m: cloudMaterialViolet },
      { x: 6, y: 7, z: -13, s: 2.8, m: cloudMaterialCoral },
      { x: -2, y: -7, z: -11, s: 2.6, m: cloudMaterialRose },
      { x: 2, y: -6, z: -10, s: 2.4, m: cloudMaterialGold },
      { x: -10, y: 1, z: -11, s: 2.2, m: cloudMaterialViolet },
      { x: 11, y: -1, z: -9, s: 2.0, m: cloudMaterialSunset },
      { x: -1, y: 5, z: -7, s: 1.6, m: cloudMaterialCoral }
    ];

    cloudConfigs.forEach(cfg => {
      let finalX = cfg.x;
      let finalY = cfg.y;
      let finalScale = cfg.s;

      if (isMobile) {
        // Do NOT multiply by aspectScale as it squeezes all clouds into the narrow center of the screen, causing massive clustering.
        // Instead, we scale X position gently to let them spread across the portrait view beautifully.
        finalX = cfg.x * 0.55;
        // Spreads clouds vertically to frame the portrait mobile view from top to bottom and keep the center content readable.
        finalY = cfg.y * 1.35;
        // Keep them grand and volumetric rather than shrinking them to tiny flat blobs!
        finalScale = cfg.s * 0.88;
      }

      createCloud(finalX, finalY, cfg.z, finalScale, cfg.m);
    });

    // 4b. Procedural Highly Realistic Sparrows
    interface SparrowData {
      group: THREE.Group;
      leftWing: THREE.Group;
      rightWing: THREE.Group;
      leftWingOuter: THREE.Group;
      rightWingOuter: THREE.Group;
      tail: THREE.Group;
      velocity: THREE.Vector3;
      baseY: number;
      speed: number;
      phaseOffset: number;
      scale: number;
      flightState: 'flapping' | 'gliding';
      stateTimer: number;
      bank: number;
      lastVelocity: THREE.Vector3;
    }

    const sparrows: SparrowData[] = [];

    // Chroma/Iridescent shader uniforms
    const chromaUniforms = {
      time: { value: 0 },
      lightPosition: { value: new THREE.Vector3(5, 10, 5) },
    };

    // Advanced Fresnel Chroma shader material for magical iridescent feathers
    const chromaMaterial = new THREE.ShaderMaterial({
      uniforms: chromaUniforms,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying vec3 vPosition;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 lightPosition;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying vec3 vPosition;

        // Infinite color-spectrum palette generator
        vec3 chroma(float t) {
          // Dynamic holographic parameters
          vec3 a = vec3(0.65, 0.5, 0.5);
          vec3 b = vec3(0.45, 0.5, 0.5);
          vec3 c = vec3(1.0, 1.0, 1.0);
          vec3 d = vec3(0.0, 0.33, 0.67);
          return a + b * cos(6.28318 * (c * t + d));
        }

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);
          
          // Fresnel equation for brilliant grazing angle iridescence
          float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.2);
          
          // Dynamic color coordinates shifting over time and space
          float shift = fract(time * 0.16 + (vPosition.x * 0.8 + vPosition.y * 0.8 + vPosition.z * 0.4) + fresnel * 0.45);
          vec3 spectrumColor = chroma(shift);
          
          // Real-time diffuse shading for depth
          vec3 lightDir = normalize(vec3(5.0, 10.0, 5.0) - vViewPosition);
          float diffuse = max(dot(normal, lightDir), 0.0) * 0.35 + 0.65;
          
          // Blend deep rich shaded iridescent colors
          vec3 finalColor = mix(spectrumColor * diffuse, spectrumColor * 1.5, fresnel * 0.85);
          
          // High-frequency specular highlight glint
          vec3 halfDir = normalize(lightDir + viewDir);
          float specular = pow(max(dot(normal, halfDir), 0.0), 24.0);
          finalColor += vec3(1.0) * specular * 0.3;
          
          gl_FragColor = vec4(finalColor, 0.92);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide
    });

    // Majestic white pigeon / dove-inspired physical materials with elegant pearlescent sheen and realistic eyes
    const pigeonMaterials = {
      bodyLight: isMobile
        ? new THREE.MeshStandardMaterial({
            color: '#FFFFFF',
            roughness: 0.4,
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#FFFFFF', // Pure pearl white
            roughness: 0.35,
            sheen: 1.0,
            sheenColor: new THREE.Color('#FFFDF9'), // Soft pearlescent white glow
          }),
      bodyDark: isMobile
        ? new THREE.MeshStandardMaterial({
            color: '#FFFFFF', // Pure pearl white
            roughness: 0.4,
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#FFFFFF', // Pure pearl white
            roughness: 0.35,
            sheen: 1.0,
            sheenColor: new THREE.Color('#FFFDF9'),
          }),
      breastLight: isMobile
        ? new THREE.MeshStandardMaterial({
            color: '#FFFFFF',
            roughness: 0.45,
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#FFFFFF',
            roughness: 0.4,
            sheen: 1.0,
            sheenColor: new THREE.Color('#FFFDF9'),
          }),
      breastDark: isMobile
        ? new THREE.MeshStandardMaterial({
            color: '#FFFFFF',
            roughness: 0.45,
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#FFFFFF',
            roughness: 0.4,
            sheen: 1.0,
            sheenColor: new THREE.Color('#FFFDF9'),
          }),
      neckCollar: isMobile
        ? new THREE.MeshStandardMaterial({
            color: '#FFFFFF',
            roughness: 0.3,
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#FFFFFF',
            roughness: 0.3,
            clearcoat: 0.6,
            clearcoatRoughness: 0.2,
            sheen: 1.0,
            sheenColor: new THREE.Color('#FFFDF9'),
          }),
      darkBar: new THREE.MeshStandardMaterial({
        color: '#FFFFFF', // Pure white bars
        roughness: 0.5,
      }),
      beak: new THREE.MeshStandardMaterial({
        color: '#F6D2C4', // Delicate soft pinkish cream beak
        roughness: 0.45,
      }),
      cere: new THREE.MeshStandardMaterial({
        color: '#FFFFFF', // Clean pure white cere
        roughness: 0.9,
      }),
      eye: new THREE.MeshStandardMaterial({
        color: '#D45D3B', // Vivid crimson iris with premium look
        roughness: 0.1,
        metalness: 0.1,
      }),
      pupil: new THREE.MeshBasicMaterial({
        color: '#0D0D0C', // Deep black pupil
      }),
      highlight: new THREE.MeshBasicMaterial({
        color: '#FFFFFF', // Eye reflection spark
      }),
      legs: new THREE.MeshStandardMaterial({
        color: '#FF8B8B', // Soft realistic coral-pink legs
        roughness: 0.5,
      }),
    };

    const createSparrow = (index: number) => {
      const sparrowGroup = new THREE.Group();
      
      // Determine if this is a soft-cream or pure-white variety
      const isDark = index % 2 === 0;
      const bodyMat = isDark ? pigeonMaterials.bodyDark : pigeonMaterials.bodyLight;
      const breastMat = isDark ? pigeonMaterials.breastDark : pigeonMaterials.breastLight;

      const segments = isMobile ? 8 : 24;

      // 1. Torso: Ultra-streamlined, sleek aerodynamic body
      const breastGeom = new THREE.SphereGeometry(0.16, segments, segments);
      breastGeom.scale(0.70, 0.72, 1.65); // Slender, smooth, elegant breast shape
      const breastMesh = new THREE.Mesh(breastGeom, breastMat);
      breastMesh.position.set(0, -0.03, 0.05);
      breastMesh.castShadow = !isMobile;
      breastMesh.receiveShadow = !isMobile;
      sparrowGroup.add(breastMesh);

      const mantleGeom = new THREE.SphereGeometry(0.14, segments, segments);
      mantleGeom.scale(0.72, 0.68, 1.60); // Tapering towards the rear back mantle
      const mantleMesh = new THREE.Mesh(mantleGeom, bodyMat);
      mantleMesh.position.set(0, 0.04, -0.02);
      mantleMesh.castShadow = !isMobile;
      mantleMesh.receiveShadow = !isMobile;
      sparrowGroup.add(mantleMesh);

      // Overlapping 3D Scapular Back Feathers (feathered shingle patterns) - Skip on mobile
      if (!isMobile) {
        const scapularGroup = new THREE.Group();
        scapularGroup.position.set(0, 0.05, -0.05);
        const featherBodyGeom = new THREE.ConeGeometry(0.03, 0.10, 4);
        featherBodyGeom.rotateX(Math.PI / 2);
        featherBodyGeom.scale(1.0, 0.05, 1.0); // Flattened cone for thin feather look
        
        for (let i = 0; i < 6; i++) {
          const fMesh = new THREE.Mesh(featherBodyGeom, bodyMat);
          fMesh.castShadow = true;
          const row = Math.floor(i / 2);
          const col = i % 2;
          fMesh.position.set((col - 0.5) * 0.08, 0.02 - row * 0.015, -row * 0.08);
          fMesh.rotation.set(0.06, (col - 0.5) * 0.12, 0);
          scapularGroup.add(fMesh);
        }
        sparrowGroup.add(scapularGroup);
      }

      // 2. Elegant Neck: Seamlessly connects body to head with custom taper
      const neckGeom = new THREE.CylinderGeometry(0.04, 0.07, 0.18, segments);
      const neckCollar = new THREE.Mesh(neckGeom, pigeonMaterials.neckCollar);
      neckCollar.position.set(0, 0.09, 0.18);
      neckCollar.rotation.x = Math.PI / 4.5; // Beautiful forward neck posture
      neckCollar.castShadow = !isMobile;
      sparrowGroup.add(neckCollar);

      // 3. Head: Slightly flattened on top, beautifully shaped crown
      const headGeom = new THREE.SphereGeometry(0.075, segments, segments);
      headGeom.scale(0.85, 0.82, 1.20); // Elongated skull for realistic avian anatomy
      const head = new THREE.Mesh(headGeom, bodyMat);
      head.position.set(0, 0.15, 0.23);
      head.castShadow = !isMobile;
      head.receiveShadow = !isMobile;
      sparrowGroup.add(head);

      // 4. Beak: Sleek, elegant, realistic tapered beak
      const beakGeom = new THREE.ConeGeometry(0.009, 0.08, 12);
      beakGeom.rotateX(Math.PI / 2);
      const beak = new THREE.Mesh(beakGeom, pigeonMaterials.beak);
      beak.position.set(0, 0.13, 0.30);
      sparrowGroup.add(beak);

      // 5. White Cere: Sits perfectly on top of beak base - Skip on mobile
      if (!isMobile) {
        const cereGeom = new THREE.SphereGeometry(0.012, 12, 12);
        cereGeom.scale(1.0, 0.6, 1.2);
        const cereMesh = new THREE.Mesh(cereGeom, pigeonMaterials.cere);
        cereMesh.position.set(0, 0.145, 0.275);
        sparrowGroup.add(cereMesh);
      }

      // 6. Eyes: High-contrast detailed eye setup - Skip on mobile
      if (!isMobile) {
        const eyeGeom = new THREE.SphereGeometry(0.011, 12, 12);
        const pupilGeom = new THREE.SphereGeometry(0.006, 8, 8);
        const eyeHighlightGeom = new THREE.SphereGeometry(0.003, 6, 6);
        
        const ringGeom = new THREE.TorusGeometry(0.013, 0.002, 6, 16);
        const ringMaterial = new THREE.MeshStandardMaterial({
          color: '#E8D3D3', // Soft coral/pinkish-grey orbital ring typical of white doves
          roughness: 0.9,
        });

        // Left Eye setup (embedded precisely in skull)
        const leftEye = new THREE.Mesh(eyeGeom, pigeonMaterials.eye);
        leftEye.position.set(-0.052, 0.16, 0.25);
        sparrowGroup.add(leftEye);

        const leftPupil = new THREE.Mesh(pupilGeom, pigeonMaterials.pupil);
        leftPupil.position.set(-0.063, 0.16, 0.26);
        sparrowGroup.add(leftPupil);

        const leftRing = new THREE.Mesh(ringGeom, ringMaterial);
        leftRing.position.set(-0.054, 0.16, 0.25);
        leftRing.rotation.y = Math.PI / 2;
        sparrowGroup.add(leftRing);

        const leftHighlight = new THREE.Mesh(eyeHighlightGeom, pigeonMaterials.highlight);
        leftHighlight.position.set(-0.064, 0.17, 0.27);
        sparrowGroup.add(leftHighlight);

        // Right Eye setup
        const rightEye = new THREE.Mesh(eyeGeom, pigeonMaterials.eye);
        rightEye.position.set(0.052, 0.16, 0.25);
        sparrowGroup.add(rightEye);

        const rightPupil = new THREE.Mesh(pupilGeom, pigeonMaterials.pupil);
        rightPupil.position.set(0.063, 0.16, 0.26);
        sparrowGroup.add(rightPupil);

        const rightRing = new THREE.Mesh(ringGeom, ringMaterial);
        rightRing.position.set(0.054, 0.16, 0.25);
        rightRing.rotation.y = -Math.PI / 2;
        sparrowGroup.add(rightRing);

        const rightHighlight = new THREE.Mesh(eyeHighlightGeom, pigeonMaterials.highlight);
        rightHighlight.position.set(0.064, 0.17, 0.27);
        sparrowGroup.add(rightHighlight);
      }

      // 6b. Tucked legs (coral-pink / aerodynamically folded) - Skip on mobile
      if (!isMobile) {
        const legGroup = new THREE.Group();
        legGroup.position.set(0, -0.14, 0.04);
        
        const thighGeom = new THREE.BoxGeometry(0.024, 0.08, 0.024);
        thighGeom.rotateX(-Math.PI / 4); // Folded back
        const footGeom = new THREE.BoxGeometry(0.014, 0.010, 0.05);
        
        // Left leg
        const leftThigh = new THREE.Mesh(thighGeom, pigeonMaterials.legs);
        leftThigh.position.set(-0.04, 0, 0);
        const leftFoot = new THREE.Mesh(footGeom, pigeonMaterials.legs);
        leftFoot.position.set(-0.04, -0.025, 0.02);
        legGroup.add(leftThigh);
        legGroup.add(leftFoot);
        
        // Right leg
        const rightThigh = new THREE.Mesh(thighGeom, pigeonMaterials.legs);
        rightThigh.position.set(0.04, 0, 0);
        const rightFoot = new THREE.Mesh(footGeom, pigeonMaterials.legs);
        rightFoot.position.set(0.04, -0.025, 0.02);
        legGroup.add(rightThigh);
        legGroup.add(rightFoot);
        
        sparrowGroup.add(legGroup);
      }

      // 7. Layered elegant white tail
      const tailGroup = new THREE.Group();
      tailGroup.position.set(0, -0.03, -0.42);
      sparrowGroup.add(tailGroup);

      const featherGeom = new THREE.BoxGeometry(0.09, 0.008, 0.45);
      
      // Center feathers (pale silver/beige band tip for realism)
      const centerFeather = new THREE.Mesh(featherGeom, pigeonMaterials.darkBar);
      centerFeather.position.set(0, 0, -0.15);
      centerFeather.rotation.x = -Math.PI / 32;
      tailGroup.add(centerFeather);

      if (!isMobile) {
        // Left offset feather
        const leftFeather = new THREE.Mesh(featherGeom, bodyMat);
        leftFeather.position.set(-0.04, -0.002, -0.14);
        leftFeather.rotation.y = Math.PI / 14;
        leftFeather.rotation.x = -Math.PI / 32;
        tailGroup.add(leftFeather);

        // Right offset feather
        const rightFeather = new THREE.Mesh(featherGeom, bodyMat);
        rightFeather.position.set(0.04, -0.002, -0.14);
        rightFeather.rotation.y = -Math.PI / 14;
        rightFeather.rotation.x = -Math.PI / 32;
        tailGroup.add(rightFeather);
      }

      // 8. Articulated Feathers Wings with elegant light-beige bars
      const leftPivotInner = new THREE.Group();
      leftPivotInner.position.set(-0.16, 0.04, 0.05);
      sparrowGroup.add(leftPivotInner);

      // Shoulder arm segment
      const leftArmGeom = new THREE.BoxGeometry(0.22, 0.02, 0.11);
      const leftArm = new THREE.Mesh(leftArmGeom, bodyMat);
      leftArm.position.set(-0.11, 0, 0);
      leftPivotInner.add(leftArm);

      // Upper wing covert feathers (layered details on upper wing) - Skip on mobile
      if (!isMobile) {
        const covertGeom = new THREE.BoxGeometry(0.10, 0.004, 0.04);
        for (let f = 0; f < 3; f++) {
          const covert = new THREE.Mesh(covertGeom, bodyMat);
          covert.position.set(-0.05 - f * 0.03, 0.008, -0.01 + f * 0.01);
          covert.rotation.y = f * 0.04;
          leftPivotInner.add(covert);
        }

        // Elegant bars on left wing
        const leftBar1 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.022, 0.12), pigeonMaterials.darkBar);
        leftBar1.position.set(-0.13, 0.01, -0.02);
        leftPivotInner.add(leftBar1);

        const leftBar2 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.022, 0.12), pigeonMaterials.darkBar);
        leftBar2.position.set(-0.08, 0.01, 0.02);
        leftPivotInner.add(leftBar2);
      }

      // Left Wing outer joint (Elbow)
      const leftPivotOuter = new THREE.Group();
      leftPivotOuter.position.set(-0.22, 0, 0);
      leftPivotInner.add(leftPivotOuter);

      const leftOuterWingGroup = new THREE.Group();
      leftPivotOuter.add(leftOuterWingGroup);

      // Staggered flight feathers (gradient colored white/cream)
      const numFeathers = isMobile ? 3 : 5;
      for (let f = 0; f < numFeathers; f++) {
        const fLength = 0.36 - (f * 0.05);
        const fGeom = new THREE.BoxGeometry(fLength, 0.006, 0.06);
        
        const fMat = f % 2 === 0 ? pigeonMaterials.darkBar : bodyMat;

        const fMesh = new THREE.Mesh(fGeom, fMat);
        fMesh.castShadow = !isMobile;
        
        const offsetZ = -0.04 + (f * 0.035);
        fMesh.position.set(-fLength / 2, -0.004 * f, offsetZ);
        fMesh.rotation.y = f * 0.06;
        fMesh.rotation.z = -f * 0.01;
        leftOuterWingGroup.add(fMesh);
      }

      // Right Wing inner segment
      const rightPivotInner = new THREE.Group();
      rightPivotInner.position.set(0.16, 0.04, 0.05);
      sparrowGroup.add(rightPivotInner);

      const rightArmGeom = new THREE.BoxGeometry(0.22, 0.02, 0.11);
      const rightArm = new THREE.Mesh(rightArmGeom, bodyMat);
      rightArm.position.set(0.11, 0, 0);
      rightPivotInner.add(rightArm);

      // Upper wing covert feathers (layered details on upper wing) - Skip on mobile
      if (!isMobile) {
        const covertGeom = new THREE.BoxGeometry(0.10, 0.004, 0.04);
        for (let f = 0; f < 3; f++) {
          const covert = new THREE.Mesh(covertGeom, bodyMat);
          covert.position.set(0.05 + f * 0.03, 0.008, -0.01 + f * 0.01);
          covert.rotation.y = -f * 0.04;
          rightPivotInner.add(covert);
        }

        // Elegant bars on right wing
        const rightBar1 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.022, 0.12), pigeonMaterials.darkBar);
        rightBar1.position.set(0.13, 0.01, -0.02);
        rightPivotInner.add(rightBar1);

        const rightBar2 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.022, 0.12), pigeonMaterials.darkBar);
        rightBar2.position.set(0.08, 0.01, 0.02);
        rightPivotInner.add(rightBar2);
      }

      // Right Wing outer joint (Elbow)
      const rightPivotOuter = new THREE.Group();
      rightPivotOuter.position.set(0.22, 0, 0);
      rightPivotInner.add(rightPivotOuter);

      const rightOuterWingGroup = new THREE.Group();
      rightPivotOuter.add(rightOuterWingGroup);

      // Staggered flight feathers (gradient colored white/cream)
      for (let f = 0; f < numFeathers; f++) {
        const fLength = 0.36 - (f * 0.05);
        const fGeom = new THREE.BoxGeometry(fLength, 0.006, 0.06);
        
        const fMat = f % 2 === 0 ? pigeonMaterials.darkBar : bodyMat;

        const fMesh = new THREE.Mesh(fGeom, fMat);
        fMesh.castShadow = !isMobile;

        const offsetZ = -0.04 + (f * 0.035);
        fMesh.position.set(fLength / 2, -0.004 * f, offsetZ);
        fMesh.rotation.y = -(f * 0.06);
        fMesh.rotation.z = f * 0.01;
        rightOuterWingGroup.add(fMesh);
      }

      // Random bounds initialization (beautifully dispersed on mobile)
      const spawnXLimit = isMobile ? 4.5 : 8.0;
      const spawnYMin = isMobile ? -4.5 : -2.0;
      const spawnYMax = isMobile ? 5.0 : 4.0;
      const spawnZLimit = isMobile ? 4.0 : 3.0;

      const x = (Math.random() - 0.5) * spawnXLimit * 2;
      const y = (Math.random() - 0.5) * (spawnYMax - spawnYMin) + (spawnYMax + spawnYMin) / 2;
      const z = (Math.random() - 0.5) * spawnZLimit * 2;
      sparrowGroup.position.set(x, y, z);

      // Set scale - larger on mobile to be clearly visible and elegant
      const s = isMobile ? (0.50 + Math.random() * 0.12) : (0.32 + Math.random() * 0.12);
      sparrowGroup.scale.setScalar(s);

      scene.add(sparrowGroup);

      const initialVelocity = new THREE.Vector3(
        (0.015 + Math.random() * 0.02) * (Math.random() > 0.5 ? 1 : -1),
        (Math.random() - 0.5) * 0.005,
        (Math.random() - 0.5) * 0.01
      );

      sparrows.push({
        group: sparrowGroup,
        leftWing: leftPivotInner,
        rightWing: rightPivotInner,
        leftWingOuter: leftPivotOuter,
        rightWingOuter: rightPivotOuter,
        tail: tailGroup,
        velocity: initialVelocity,
        baseY: y,
        speed: 1.5 + Math.random() * 1.5,
        phaseOffset: Math.random() * Math.PI * 2,
        scale: s,
        flightState: Math.random() > 0.5 ? 'flapping' : 'gliding',
        stateTimer: 1.0 + Math.random() * 3.0,
        bank: 0,
        lastVelocity: initialVelocity.clone(),
      });
    };

    // Create a beautiful, balanced flock of sparrows (more on desktop to see flocking, perfect density on mobile)
    const flockSize = isMobile ? 5 : 8;
    for (let i = 0; i < flockSize; i++) {
      createSparrow(i);
    }

    // 4c. Floating Breeze Particles (Soft dandelion seeds / light motes)
    const particleCount = 45;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleSpeeds: number[] = [];
    const particleOffsets: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      // Spread across the viewport coordinates
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;

      particleSpeeds.push(0.005 + Math.random() * 0.01);
      particleOffsets.push(Math.random() * Math.PI * 2);
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Create custom soft circular point sprite canvas texture
    const createCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        grad.addColorStop(0, 'rgba(250, 248, 245, 1)');
        grad.addColorStop(0.5, 'rgba(197, 139, 112, 0.4)');
        grad.addColorStop(1, 'rgba(250, 248, 245, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.35,
      map: createCircleTexture(),
      transparent: true,
      opacity: 0.8,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);


    // --- 5. INTERACTIVE CURSOR MOUSE LISTENERS ---
    const handleMouseMove = (event: MouseEvent) => {
      // Normalize mouse coordinates: -1 to +1
      mouseRef.current.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);


    // --- 6. RENDER LOOP ---
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsedTime = clock.getElapsedTime();

      // Sync the holographic chroma timeline uniform with elapsedTime
      chromaUniforms.time.value = elapsedTime;

      // 6a. Smoothly interpolate mouse parallax coordinates
      const mouseSpeed = 0.04;
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * mouseSpeed;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * mouseSpeed;

      // Subtle parallax camera tilt (expensive agency motion feel)
      camera.position.x = mouseRef.current.x * 2.2;
      camera.position.y = mouseRef.current.y * 1.5;
      camera.lookAt(0, 0.5, 0);

      // Rotate light slightly based on mouse for shifting glints
      sunLight.position.x = 5 + mouseRef.current.x * 3;
      sunLight.position.y = 10 + mouseRef.current.y * 2;

      // 6b. Animate Clouds (very slow elegant horizontal drift, wrapping, and organic cloud puff breathing)
      clouds.forEach((cloudObj, idx) => {
        const { group, puffs } = cloudObj;
        
        // Gentle horizontal gliding across the screen matching wind forces
        const driftSpeed = 0.002 * (1 + (idx % 3) * 0.15);
        group.position.x += driftSpeed;
        
        // Softly wrap around when drifting past boundaries (dynamically calculated for perfect mobile/desktop scale)
        const boundaryLimit = isMobile ? 9.0 : 22;
        if (group.position.x > boundaryLimit) {
          group.position.x = -boundaryLimit;
        }

        puffs.forEach((puff) => {
          // Slow dynamic breathing scale representing realistic shifting volume
          const scaleFactor = 1 + Math.sin(elapsedTime * puff.speed + puff.phase) * 0.08;
          puff.mesh.scale.copy(puff.baseScale).multiplyScalar(scaleFactor);

          // Subtle organic positional drift inside the cloud group
          puff.mesh.position.x = puff.basePos.x + Math.sin(elapsedTime * 0.25 + puff.phase) * 0.06;
          puff.mesh.position.y = puff.basePos.y + Math.cos(elapsedTime * 0.25 + puff.phase) * 0.03;
        });
      });

      // 6c. Animate Sparrows (organic flock paths, smooth 3D boid physics, state-based aerodynamics & lifelike wing gestures)
      sparrows.forEach((sparrow) => {
        const { group, leftWing, rightWing, leftWingOuter, rightWingOuter, velocity, phaseOffset, speed } = sparrow;

        // 1. Accumulate physical forces (Boids flocking model + boundary steering + flight states + wind turbulence)
        const acceleration = new THREE.Vector3();

        // Flocking variables
        const sepDist = 2.0;
        const alignDist = 5.0;
        const cohesionDist = 5.0;

        const sepSteer = new THREE.Vector3();
        const alignSteer = new THREE.Vector3();
        const cohSteer = new THREE.Vector3();

        let sepCount = 0;
        let alignCount = 0;
        let cohCount = 0;

        sparrows.forEach((other) => {
          if (other !== sparrow) {
            const dist = group.position.distanceTo(other.group.position);
            
            // Separation: Keep distance to prevent overlapping using advanced lateral collision avoidance
            if (dist < sepDist && dist > 0) {
              const diff = new THREE.Vector3().subVectors(group.position, other.group.position);
              
              // Standard inverse distance push force
              const pushForce = diff.clone().normalize().divideScalar(dist);
              sepSteer.add(pushForce);

              // Organic lateral side-slip collision avoidance vector to make flight feel less predictable and more fluid
              const sideSlip = new THREE.Vector3().crossVectors(diff, new THREE.Vector3(0, 1, 0)).normalize();
              const sideDir = (sparrows.indexOf(sparrow) + sparrows.indexOf(other)) % 2 === 0 ? 1 : -1;
              // Add a smooth horizontal gliding avoidance force that diminishes over distance
              sepSteer.addScaledVector(sideSlip, sideDir * 0.65 * (1.0 - dist / sepDist));

              sepCount++;
            }

            // Alignment: Match heading of neighbors
            if (dist < alignDist) {
              alignSteer.add(other.velocity);
              alignCount++;
            }

            // Cohesion: Stay near neighbor group center
            if (dist < cohesionDist) {
              cohSteer.add(other.group.position);
              cohCount++;
            }
          }
        });

        // Normalize boid forces
        if (sepCount > 0) sepSteer.divideScalar(sepCount);
        if (alignCount > 0) {
          alignSteer.divideScalar(alignCount);
          alignSteer.sub(velocity).multiplyScalar(0.04);
        }
        if (cohCount > 0) {
          cohSteer.divideScalar(cohCount);
          cohSteer.sub(group.position).multiplyScalar(0.005);
        }

        // Add boid forces to acceleration
        acceleration.addScaledVector(sepSteer, 0.12);
        acceleration.addScaledVector(alignSteer, 0.05);
        acceleration.addScaledVector(cohSteer, 0.02);

        // 2. Flight State Engine (Flapping vs Gliding)
        sparrow.stateTimer -= 0.016; // Approx 1 frame at 60fps
        if (sparrow.stateTimer <= 0) {
          if (sparrow.flightState === 'flapping') {
            sparrow.flightState = 'gliding';
            sparrow.stateTimer = 1.8 + Math.random() * 3.2; // Glide for 1.8 - 5.0s
          } else {
            sparrow.flightState = 'flapping';
            sparrow.stateTimer = 1.5 + Math.random() * 2.5; // Flap for 1.5 - 4.0s
          }
        }

        // Add physical state-dependent forces
        if (sparrow.flightState === 'flapping') {
          // Accelerate in forward flight direction
          const forward = velocity.clone().normalize();
          acceleration.addScaledVector(forward, 0.0006);
          // Apply sinusoidal upward flapping lift force
          acceleration.y += 0.0004 + Math.sin(elapsedTime * 10 + phaseOffset) * 0.0003;
        } else {
          // Slow drag in gliding state
          velocity.multiplyScalar(0.994);
          // Subtle sink speed (losing altitude gracefully)
          acceleration.y -= 0.00015;
        }

        // 3. Ambient wind turbulence (Brownian flutter/micro-currents)
        const wind = new THREE.Vector3(
          Math.sin(elapsedTime * 2.5 + phaseOffset) * 0.00012,
          Math.cos(elapsedTime * 3.0 + phaseOffset) * 0.00008,
          Math.sin(elapsedTime * 1.8 + phaseOffset) * 0.00012
        );
        acceleration.add(wind);

        // 4. Smooth Boundary Containment (Steer away from limits instead of teleportation)
        const boundarySteer = new THREE.Vector3();
        const xLimit = isMobile ? 4.8 : 11.5;
        const yMin = isMobile ? -4.5 : -2.8;
        const yMax = isMobile ? 5.0 : 4.8;
        const zLimit = isMobile ? 4.0 : 5.5;

        if (group.position.x > xLimit) boundarySteer.x = -0.015;
        if (group.position.x < -xLimit) boundarySteer.x = 0.015;
        if (group.position.y > yMax) boundarySteer.y = -0.015;
        if (group.position.y < yMin) boundarySteer.y = 0.015;
        if (group.position.z > zLimit) boundarySteer.z = -0.015;
        if (group.position.z < -zLimit) boundarySteer.z = 0.015;

        acceleration.add(boundarySteer);

        // 5. Mouse Startle / Attraction (Spooked by immediate mouse presence)
        const dx = group.position.x - camera.position.x;
        const dy = group.position.y - camera.position.y;
        const distToCursor = Math.sqrt(dx * dx + dy * dy);
        if (distToCursor < 3.8) {
          const pushForce = (3.8 - distToCursor) * 0.004;
          acceleration.x += dx > 0 ? pushForce : -pushForce;
          acceleration.y += dy > 0 ? pushForce : -pushForce;

          // Trigger immediate escape flap response
          if (sparrow.flightState === 'gliding') {
            sparrow.flightState = 'flapping';
            sparrow.stateTimer = 2.0 + Math.random() * 1.5;
          }
        }

        // 6. Integrate acceleration into velocity & clamp speeds based on state
        velocity.add(acceleration);

        const minSpd = sparrow.flightState === 'gliding' ? 0.015 : 0.024;
        const maxSpd = sparrow.flightState === 'gliding' ? 0.035 : 0.052;
        const currentSpeed = velocity.length();

        if (currentSpeed < minSpd) {
          velocity.normalize().multiplyScalar(minSpd);
        } else if (currentSpeed > maxSpd) {
          velocity.normalize().multiplyScalar(maxSpd);
        }

        // 7. Update Position
        group.position.add(velocity);

        // Apply a gentle non-accumulating 'bobbing' and 'floating' breathing animation
        const prevBob = Math.sin((elapsedTime - 0.016) * 3.5 + phaseOffset) * 0.08;
        const currentBob = Math.sin(elapsedTime * 3.5 + phaseOffset) * 0.08;
        group.position.y += (currentBob - prevBob);

        // Double check position limits for hard wrapping (safety fallback only)
        if (group.position.x > xLimit + 2) group.position.x = -(xLimit + 1.8);
        if (group.position.x < -(xLimit + 2)) group.position.x = xLimit + 1.8;

        // 8. Dynamic Orientation: Point in flight direction
        const lookTarget = new THREE.Vector3().copy(group.position).add(velocity);
        group.lookAt(lookTarget);

        // 9. Aerodynamic Banking/Rolling proportional to actual horizontal turn rate
        const lastVelPlane = sparrow.lastVelocity.clone().projectOnPlane(new THREE.Vector3(0, 1, 0)).normalize();
        const currentVelPlane = velocity.clone().projectOnPlane(new THREE.Vector3(0, 1, 0)).normalize();
        
        let turnAngle = 0;
        if (lastVelPlane.lengthSq() > 0.1 && currentVelPlane.lengthSq() > 0.1) {
          turnAngle = Math.atan2(
            currentVelPlane.z * lastVelPlane.x - currentVelPlane.x * lastVelPlane.z,
            currentVelPlane.x * lastVelPlane.x + currentVelPlane.z * lastVelPlane.z
          );
        }

        // Target banking proportional to horizontal angular velocity
        const targetBank = turnAngle * 12.0; 
        sparrow.bank += (targetBank - sparrow.bank) * 0.12;
        
        // Clamp banking to realistic limit (60 degrees / ~1.05 radians)
        const maxBank = 1.05;
        sparrow.bank = Math.max(-maxBank, Math.min(maxBank, sparrow.bank));
        group.rotation.z = sparrow.bank;

        // Cache last velocity for next turn rate estimation
        sparrow.lastVelocity.copy(velocity);

        // 10. Dual-jointed feather wing flapping gestures (highly organic elbow + shoulder timing)
        let wingAngleInner = 0;
        let wingAngleOuter = 0;
        let wingSweep = 0;

        // Tail movement variables
        let tailScaleX = 1.0;
        let tailAngleX = -0.08;
        let tailAngleY = -sparrow.bank * 0.45;
        let tailAngleZ = -sparrow.bank * 0.2;

        if (sparrow.flightState === 'gliding') {
          // Stationary glide dihedral (wings V-angled slightly upwards in a majestic V-shape, highly characteristic of soaring pigeons)
          // Plus a micro-wobble to show wind turbulence pushing against feathers
          const microFlutter = Math.sin(elapsedTime * 12 + phaseOffset) * 0.015;
          wingAngleInner = 0.28 + microFlutter;
          // Elbow angles tucked slightly down and backward during glides for realistic bird silhouette
          wingAngleOuter = -0.15 - microFlutter;
          wingSweep = 0.16; // sweep wings backward slightly for aerodynamic glide form

          tailScaleX = 1.35; // Fan tail out wide for maximum lift during glide
          tailAngleX = -0.04;
        } else {
          // Dynamic high-fidelity pigeon wing stroke: slower, sweeping, powerful beats
          const flapSpeed = 4.8 * speed;
          const flapCycle = elapsedTime * flapSpeed + phaseOffset;
          
          // Pigeon downstroke goes slightly forward and deep, upstroke raises wings high above the back
          wingAngleInner = Math.sin(flapCycle) * 0.75 - 0.15;
          
          // Dual-jointed trailing wrist/elbow action lagging behind shoulder for photorealistic biological movement
          wingAngleOuter = Math.sin(flapCycle - 0.7) * 0.5;

          // sweep wings forward on downstroke and backward on upstroke
          wingSweep = Math.cos(flapCycle) * 0.15;

          // Tail flares/fans dynamically on the downstroke to capture upward lift force
          tailScaleX = 0.95 + Math.max(0, -Math.sin(flapCycle)) * 0.4;
          tailAngleX = -0.08 + Math.cos(flapCycle) * 0.08;
        }

        // Symmetrical rotations to wing joint hinges
        leftWing.rotation.z = wingAngleInner;
        rightWing.rotation.z = -wingAngleInner;

        leftWing.rotation.y = wingSweep;
        rightWing.rotation.y = -wingSweep;

        leftWingOuter.rotation.z = wingAngleOuter;
        rightWingOuter.rotation.z = -wingAngleOuter;

        // Apply rudder tail rotation and fanning scales
        if (sparrow.tail) {
          sparrow.tail.scale.x = tailScaleX;
          sparrow.tail.rotation.x = tailAngleX;
          sparrow.tail.rotation.y = tailAngleY;
          sparrow.tail.rotation.z = tailAngleZ;
        }
      });

      // 6d. Breeze Particles movement logic
      const posAttr = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        // Particles drift steadily up & right
        posArr[i * 3] += particleSpeeds[i] * 1.5 + (mouseRef.current.x * 0.02); // influenced by mouse breeze
        posArr[i * 3 + 1] += particleSpeeds[i] * 0.8 + Math.sin(elapsedTime + particleOffsets[i]) * 0.008;

        // Reset if particles exit screen heights or widths
        if (posArr[i * 3 + 1] > 7) {
          posArr[i * 3 + 1] = -7;
          posArr[i * 3] = (Math.random() - 0.5) * 20;
        }
        if (posArr[i * 3] > 14) {
          posArr[i * 3] = -14;
          posArr[i * 3 + 1] = (Math.random() - 0.5) * 12;
        }
      }
      posAttr.needsUpdate = true;

      // Render updated frame
      renderer.render(scene, camera);
    };

    animate();


    // --- 7. RESIZE OBSERVER (FLEXIBLE CANVAS BOXING) ---
    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio, 2));
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);


    // --- 8. CLEANUP MEMORY PREVENT LEAKS ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      
      // Dispose materials, geometries, and renderer
      scene.clear();
      cloudMaterialSunset.dispose();
      cloudMaterialGold.dispose();
      
      // Dispose unique pigeon materials cleanly
      const uniqueMaterials = new Set(Object.values(pigeonMaterials));
      uniqueMaterials.forEach((m: any) => {
        if (m && typeof m.dispose === 'function') {
          m.dispose();
        }
      });
      
      particleMaterial.dispose();
      particleGeometry.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-10 select-none opacity-85 mix-blend-normal"
      style={{ touchAction: 'none' }}
    />
  );
}
