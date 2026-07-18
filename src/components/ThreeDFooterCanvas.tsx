import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SparrowData {
  group: THREE.Group;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  leftWingOuter: THREE.Group;
  rightWingOuter: THREE.Group;
  tail: THREE.Group;
  velocity: THREE.Vector3;
  phaseOffset: number;
  speed: number;
  flightState: 'flapping' | 'gliding';
  stateTimer: number;
}

export default function ThreeDFooterCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let width = container.clientWidth;
    let height = container.clientHeight;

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
    
    // Transparent background, no fog to prevent solid-color clipping over the cinematic video background
    // scene.fog = new THREE.FogExp2('#E07250', 0.05);

    const camera = new THREE.PerspectiveCamera(24, width / height, 0.1, 100);
    camera.position.set(0, 0, 24);

    // --- 3. RENDERER SETUP ---
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // --- 4. LIGHTING (SUNSET MODE) ---
    // Soft peachy ambient light
    const ambientLight = new THREE.AmbientLight('#FCE5D8', 1.4);
    scene.add(ambientLight);

    // Warm golden hour sun casting soft shadows
    const sunLight = new THREE.DirectionalLight('#FF9F68', 2.5);
    sunLight.position.set(5, 8, 5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 512;
    sunLight.shadow.mapSize.height = 512;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 25;
    sunLight.shadow.bias = -0.001;
    scene.add(sunLight);

    // Deep twilight mauve spot light
    const twilightSpot = new THREE.SpotLight('#8E5F7E', 3.0);
    twilightSpot.position.set(-6, 4, 4);
    twilightSpot.angle = Math.PI / 4;
    twilightSpot.penumbra = 0.8;
    scene.add(twilightSpot);

    // Rich fiery red-orange rim light
    const rimLight = new THREE.PointLight('#FF5E36', 3.5, 18);
    rimLight.position.set(2, -4, 2);
    scene.add(rimLight);

    // --- 5. PROCEDURAL CLOUDS ---
    const clouds: Array<{
      group: THREE.Group;
      puffs: Array<{
        mesh: THREE.Mesh;
        baseScale: THREE.Vector3;
        basePos: THREE.Vector3;
        speed: number;
        phase: number;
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

    // High-fidelity soft volumetric Sunset Clouds Material
    const cloudMaterialSunset = new THREE.MeshStandardMaterial({
      color: '#FFE6D9', // Soft luxurious pearlescent sunset cream
      roughness: 1.0,
      metalness: 0.0,
      transparent: true,
      opacity: isMobile ? 0.65 : 0.90, // Soft, dreamy and luxurious
      depthWrite: false, // Perfect rendering order with zero sorting glitches
      side: THREE.FrontSide, // FrontSide only prevents internal self-intersection glitches & sorting artifacts
    });

    // High-fidelity soft volumetric Golden Clouds Material
    const cloudMaterialGold = new THREE.MeshStandardMaterial({
      color: '#FFF2D6', // Luminous ivory-gold
      roughness: 1.0,
      metalness: 0.0,
      transparent: true,
      opacity: isMobile ? 0.65 : 0.92, // Soft, dreamy and luxurious
      depthWrite: false, // Perfect rendering order with zero sorting glitches
      side: THREE.FrontSide, // FrontSide only prevents internal self-intersection glitches & sorting artifacts
    });

    const createCloud = (x: number, y: number, z: number, scale: number, material: THREE.Material) => {
      const cloudGroup = new THREE.Group();
      const cloudPuffsList: Array<{
        mesh: THREE.Mesh;
        baseScale: THREE.Vector3;
        basePos: THREE.Vector3;
        speed: number;
        phase: number;
      }> = [];

      // Core volume (Flattened to resemble realistic wind-sheared layers)
      const sphereSegments = isMobile ? 16 : 16; // Maintain smooth geometry on mobile
      const coreGeom = new THREE.SphereGeometry(1.2, sphereSegments, sphereSegments);
      deformSphere(coreGeom, isMobile ? 0.12 : 0.28);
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
        baseScale: new THREE.Vector3(coreScaleX, coreScaleY, coreScaleZ),
        basePos: new THREE.Vector3(0, 0, 0),
        speed: 0.3 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
      });

      // Flanking puffs (reduced count on mobile to maximize performance)
      const numPuffs = isMobile ? 3 : (10 + Math.floor(Math.random() * 5));
      for (let i = 0; i < numPuffs; i++) {
        const radius = 0.4 + Math.random() * 0.6;
        const puffGeom = new THREE.SphereGeometry(radius, sphereSegments, sphereSegments);
        deformSphere(puffGeom, isMobile ? 0.10 : 0.24);
        const puffMesh = new THREE.Mesh(puffGeom, material);
        puffMesh.castShadow = !isMobile;
        puffMesh.receiveShadow = !isMobile;

        const angle = (i / numPuffs) * Math.PI * 2;
        const dist = 0.6 + Math.random() * 1.0;
        const px = Math.cos(angle) * dist * 2.2; // Stretched further horizontally
        const py = (Math.random() - 0.5) * 0.4; // Tighter vertical dispersion for elegance
        const pz = Math.sin(angle) * dist * 0.8;
        puffMesh.position.set(px, py, pz);

        // Stretch and flatten secondary puffs horizontally to resemble natural wind-sheared cumulus
        const scaleX = 1.4 + Math.random() * 0.7;
        const scaleY = 0.4 + Math.random() * 0.3;
        const scaleZ = 0.9 + Math.random() * 0.4;
        puffMesh.scale.set(scaleX, scaleY, scaleZ);
        cloudGroup.add(puffMesh);

        cloudPuffsList.push({
          mesh: puffMesh,
          baseScale: puffMesh.scale.clone(),
          basePos: new THREE.Vector3(px, py, pz),
          speed: 0.4 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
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

    // Instantiate elegant sunset clouds tightly aligned within the safe vertical frame (fewer on mobile)
    const maxClouds = isMobile ? 3 : 8;
    const cloudConfigs = isMobile ? [
      // Mobile-optimized footer layout: smaller, pushed back and elegantly aligned
      { x: -2.2, y: 0.1, z: -8, s: 0.6, m: cloudMaterialSunset }, // Left corner framing
      { x: 2.2, y: 0.2, z: -10, s: 0.7, m: cloudMaterialGold },   // Right corner framing
      { x: 0, y: -0.3, z: -9, s: 0.5, m: cloudMaterialSunset }     // Centered low-profile accent
    ] : [
      { x: -10, y: 0.2, z: -8, s: 1.1, m: cloudMaterialSunset },
      { x: 10, y: 0.1, z: -10, s: 1.2, m: cloudMaterialGold },
      { x: -5, y: -0.2, z: -6, s: 0.9, m: cloudMaterialSunset },
      { x: 5, y: -0.1, z: -9, s: 1.2, m: cloudMaterialGold },
      { x: 0, y: 0.3, z: -12, s: 1.5, m: cloudMaterialGold },
      { x: -13, y: 0.2, z: -14, s: 1.6, m: cloudMaterialGold },
      { x: 13, y: -0.1, z: -11, s: 1.4, m: cloudMaterialSunset },
      { x: 2, y: -0.3, z: -7, s: 0.8, m: cloudMaterialSunset }
    ];

    cloudConfigs.slice(0, maxClouds).forEach(cfg => {
      createCloud(cfg.x, cfg.y, cfg.z, cfg.s, cfg.m);
    });

    // --- 5. PROCEDURAL HIGHLY REALISTIC CHROMATIC SPARROWS ---
    const sparrows: SparrowData[] = [];

    // Chroma Timeline Uniform
    const chromaUniforms = {
      time: { value: 0 },
      lightPosition: { value: new THREE.Vector3(5, 8, 5) },
    };

    // Advanced Fresnel Chroma shader material for iridescence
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

        vec3 chroma(float t) {
          vec3 a = vec3(0.65, 0.5, 0.5);
          vec3 b = vec3(0.45, 0.5, 0.5);
          vec3 c = vec3(1.0, 1.0, 1.0);
          vec3 d = vec3(0.0, 0.33, 0.67);
          return a + b * cos(6.28318 * (c * t + d));
        }

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);
          
          float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.2);
          float shift = fract(time * 0.15 + (vPosition.x * 0.8 + vPosition.y * 0.8 + vPosition.z * 0.4) + fresnel * 0.45);
          vec3 spectrumColor = chroma(shift);
          
          vec3 lightDir = normalize(vec3(5.0, 8.0, 5.0) - vViewPosition);
          float diffuse = max(dot(normal, lightDir), 0.0) * 0.35 + 0.65;
          
          vec3 finalColor = mix(spectrumColor * diffuse, spectrumColor * 1.5, fresnel * 0.85);
          
          vec3 halfDir = normalize(lightDir + viewDir);
          float specular = pow(max(dot(normal, halfDir), 0.0), 24.0);
          finalColor += vec3(1.0) * specular * 0.3;
          
          gl_FragColor = vec4(finalColor, 0.9);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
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

      // 1. Torso: Sleek, robust aerodynamic dove/pigeon body
      const breastGeom = new THREE.SphereGeometry(0.24, segments, segments);
      breastGeom.scale(0.85, 0.90, 1.35); // Slender, smooth, elegant breast shape
      const breastMesh = new THREE.Mesh(breastGeom, breastMat);
      breastMesh.position.set(0, -0.03, 0.05);
      breastMesh.castShadow = !isMobile;
      breastMesh.receiveShadow = !isMobile;
      sparrowGroup.add(breastMesh);

      const mantleGeom = new THREE.SphereGeometry(0.22, segments, segments);
      mantleGeom.scale(0.88, 0.85, 1.30); // Tapering towards the rear back mantle
      const mantleMesh = new THREE.Mesh(mantleGeom, bodyMat);
      mantleMesh.position.set(0, 0.04, -0.02);
      mantleMesh.castShadow = !isMobile;
      mantleMesh.receiveShadow = !isMobile;
      sparrowGroup.add(mantleMesh);

      // Overlapping 3D Scapular Back Feathers (feathered shingle patterns) - Skip on mobile
      if (!isMobile) {
        const scapularGroup = new THREE.Group();
        scapularGroup.position.set(0, 0.05, -0.05);
        const featherBodyGeom = new THREE.ConeGeometry(0.04, 0.12, 4);
        featherBodyGeom.rotateX(Math.PI / 2);
        featherBodyGeom.scale(1.0, 0.06, 1.0); // Flattened cone for thin feather look
        
        for (let i = 0; i < 6; i++) {
          const fMesh = new THREE.Mesh(featherBodyGeom, bodyMat);
          fMesh.castShadow = true;
          const row = Math.floor(i / 2);
          const col = i % 2;
          fMesh.position.set((col - 0.5) * 0.11, 0.02 - row * 0.015, -row * 0.08);
          fMesh.rotation.set(0.06, (col - 0.5) * 0.12, 0);
          scapularGroup.add(fMesh);
        }
        sparrowGroup.add(scapularGroup);
      }

      // 2. Elegant Neck: Seamlessly connects body to head with custom taper
      const neckGeom = new THREE.CylinderGeometry(0.07, 0.11, 0.18, segments);
      const neckCollar = new THREE.Mesh(neckGeom, pigeonMaterials.neckCollar);
      neckCollar.position.set(0, 0.09, 0.18);
      neckCollar.rotation.x = Math.PI / 4.5; // Beautiful forward neck posture
      neckCollar.castShadow = !isMobile;
      sparrowGroup.add(neckCollar);

      // 3. Head: Slightly flattened on top, beautifully shaped crown
      const headGeom = new THREE.SphereGeometry(0.10, segments, segments);
      headGeom.scale(1.0, 0.95, 1.15); // Elongated skull for realistic avian anatomy
      const head = new THREE.Mesh(headGeom, bodyMat);
      head.position.set(0, 0.16, 0.25);
      head.castShadow = !isMobile;
      head.receiveShadow = !isMobile;
      sparrowGroup.add(head);

      // 4. Beak: Sleek, elegant, realistic tapered beak
      const beakGeom = new THREE.ConeGeometry(0.012, 0.09, 12);
      beakGeom.rotateX(Math.PI / 2);
      const beak = new THREE.Mesh(beakGeom, pigeonMaterials.beak);
      beak.position.set(0, 0.14, 0.36);
      sparrowGroup.add(beak);

      // 5. White Cere: Sits perfectly on top of beak base - Skip on mobile
      if (!isMobile) {
        const cereGeom = new THREE.SphereGeometry(0.018, 12, 12);
        cereGeom.scale(1.0, 0.6, 1.2);
        const cereMesh = new THREE.Mesh(cereGeom, pigeonMaterials.cere);
        cereMesh.position.set(0, 0.155, 0.33);
        sparrowGroup.add(cereMesh);
      }

      // 6. Eyes: High-contrast detailed eye setup - Skip on mobile
      if (!isMobile) {
        const eyeGeom = new THREE.SphereGeometry(0.015, 12, 12);
        const pupilGeom = new THREE.SphereGeometry(0.008, 8, 8);
        const eyeHighlightGeom = new THREE.SphereGeometry(0.004, 6, 6);
        
        const ringGeom = new THREE.TorusGeometry(0.018, 0.003, 6, 16);
        const ringMaterial = new THREE.MeshStandardMaterial({
          color: '#E8D3D3', // Soft coral/pinkish-grey orbital ring typical of white doves
          roughness: 0.9,
        });

        // Left Eye setup (embedded precisely in skull)
        const leftEye = new THREE.Mesh(eyeGeom, pigeonMaterials.eye);
        leftEye.position.set(-0.07, 0.17, 0.28);
        sparrowGroup.add(leftEye);

        const leftPupil = new THREE.Mesh(pupilGeom, pigeonMaterials.pupil);
        leftPupil.position.set(-0.084, 0.17, 0.29);
        sparrowGroup.add(leftPupil);

        const leftRing = new THREE.Mesh(ringGeom, ringMaterial);
        leftRing.position.set(-0.072, 0.17, 0.28);
        leftRing.rotation.y = Math.PI / 2;
        sparrowGroup.add(leftRing);

        const leftHighlight = new THREE.Mesh(eyeHighlightGeom, pigeonMaterials.highlight);
        leftHighlight.position.set(-0.085, 0.18, 0.30);
        sparrowGroup.add(leftHighlight);

        // Right Eye setup
        const rightEye = new THREE.Mesh(eyeGeom, pigeonMaterials.eye);
        rightEye.position.set(0.07, 0.17, 0.28);
        sparrowGroup.add(rightEye);

        const rightPupil = new THREE.Mesh(pupilGeom, pigeonMaterials.pupil);
        rightPupil.position.set(0.084, 0.17, 0.29);
        sparrowGroup.add(rightPupil);

        const rightRing = new THREE.Mesh(ringGeom, ringMaterial);
        rightRing.position.set(0.072, 0.17, 0.28);
        rightRing.rotation.y = -Math.PI / 2;
        sparrowGroup.add(rightRing);

        const rightHighlight = new THREE.Mesh(eyeHighlightGeom, pigeonMaterials.highlight);
        rightHighlight.position.set(0.085, 0.18, 0.30);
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
      const covertGeom = new THREE.BoxGeometry(0.10, 0.004, 0.04);
      if (!isMobile) {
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

      // Right Wing
      const rightPivotInner = new THREE.Group();
      rightPivotInner.position.set(0.16, 0.04, 0.05);
      sparrowGroup.add(rightPivotInner);

      const rightArmGeom = new THREE.BoxGeometry(0.22, 0.02, 0.11);
      const rightArm = new THREE.Mesh(rightArmGeom, bodyMat);
      rightArm.position.set(0.11, 0, 0);
      rightPivotInner.add(rightArm);

      // Upper wing covert feathers (layered details on upper wing) - Skip on mobile
      if (!isMobile) {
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

      // Positioning in Footer Space
      const px = (Math.random() - 0.5) * (isMobile ? 4.5 : 16);
      const py = (Math.random() - 0.5) * (isMobile ? 4.0 : 3); // Kept lower vertically to avoid edge clashing
      const pz = (Math.random() - 0.5) * 4 - 2;
      sparrowGroup.position.set(px, py, pz);
      
      const scale = isMobile ? (0.45 + Math.random() * 0.1) : (0.32 + Math.random() * 0.12);
      sparrowGroup.scale.setScalar(scale);

      scene.add(sparrowGroup);

      // Fly speeds
      const flySpeed = 0.03 + Math.random() * 0.03;
      const initialVelocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.04,
        (Math.random() - 0.5) * 0.02,
        -Math.random() * 0.04 - 0.02
      ).normalize().multiplyScalar(flySpeed);

      sparrows.push({
        group: sparrowGroup,
        leftWing: leftPivotInner,
        rightWing: rightPivotInner,
        leftWingOuter: leftPivotOuter,
        rightWingOuter: rightPivotOuter,
        tail: tailGroup,
        velocity: initialVelocity,
        phaseOffset: Math.random() * Math.PI * 2,
        speed: flySpeed,
        flightState: Math.random() > 0.5 ? 'flapping' : 'gliding',
        stateTimer: 1.0 + Math.random() * 3.0,
      });
    };

    // Instantiate 3 highly detailed, elegant pigeons for a beautiful uncluttered footer
    for (let i = 0; i < 3; i++) {
      createSparrow(i);
    }

    // --- 6. FLOATING PARTICLES ---
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 40;
    const positions = new Float32Array(particleCount * 3);
    const particleSpeeds: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 4;
      particleSpeeds.push(0.01 + Math.random() * 0.02);
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: '#FFEAA7',
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // --- 7. MOUSE PARALLAX & MOVEMENT EVENTS ---
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseRef.current.targetX = (x / rect.width) * 2 - 1;
      mouseRef.current.targetY = -(y / rect.height) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // --- 8. ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsedTime = clock.getElapsedTime();

      // Sync chroma timeline
      chromaUniforms.time.value = elapsedTime;

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Subtle parallax camera tilt
      camera.position.x = mouseRef.current.x * 1.5;
      camera.position.y = mouseRef.current.y * 1.0;
      camera.lookAt(0, 0, 0);

      // Gentle sun light rotation based on mouse
      sunLight.position.x = 5 + mouseRef.current.x * 2;
      sunLight.position.y = 8 + mouseRef.current.y * 1.5;

      // Animate Clouds (very slow elegant horizontal drift, wrapping, and organic cloud puff breathing)
      clouds.forEach((cloudObj, idx) => {
        const { group, puffs } = cloudObj;
        
        // Gentle horizontal gliding across the screen matching wind forces
        const driftSpeed = 0.002 * (1 + (idx % 3) * 0.15);
        group.position.x += driftSpeed;
        
        // Softly wrap around when drifting past boundaries
        const boundaryLimit = 22;
        if (group.position.x > boundaryLimit) {
          group.position.x = -boundaryLimit;
        }

        puffs.forEach((puff) => {
          const scaleFactor = 1 + Math.sin(elapsedTime * puff.speed + puff.phase) * 0.08;
          puff.mesh.scale.copy(puff.baseScale).multiplyScalar(scaleFactor);
          puff.mesh.position.x = puff.basePos.x + Math.sin(elapsedTime * 0.25 + puff.phase) * 0.04;
          puff.mesh.position.y = puff.basePos.y + Math.cos(elapsedTime * 0.25 + puff.phase) * 0.02;
        });
      });

      // Animate Chromatic Sparrows
      sparrows.forEach((sparrow) => {
        const { group, leftWing, rightWing, leftWingOuter, rightWingOuter, velocity, phaseOffset } = sparrow;

        const acceleration = new THREE.Vector3();

        // Flocking boid model parameters
        const sepDist = 2.2;
        const alignDist = 4.5;
        const cohesionDist = 4.5;

        const sepSteer = new THREE.Vector3();
        const alignSteer = new THREE.Vector3();
        const cohSteer = new THREE.Vector3();

        let sepCount = 0;
        let alignCount = 0;
        let cohCount = 0;

        sparrows.forEach((other) => {
          if (other !== sparrow) {
            const dist = group.position.distanceTo(other.group.position);
            
            if (dist < sepDist && dist > 0) {
              const diff = new THREE.Vector3().subVectors(group.position, other.group.position);
              diff.normalize().divideScalar(dist);
              sepSteer.add(diff);
              sepCount++;
            }
            if (dist < alignDist) {
              alignSteer.add(other.velocity);
              alignCount++;
            }
            if (dist < cohesionDist) {
              cohSteer.add(other.group.position);
              cohCount++;
            }
          }
        });

        if (sepCount > 0) sepSteer.divideScalar(sepCount);
        if (alignCount > 0) {
          alignSteer.divideScalar(alignCount);
          alignSteer.sub(velocity).multiplyScalar(0.05);
        }
        if (cohCount > 0) {
          cohSteer.divideScalar(cohCount);
          cohSteer.sub(group.position).multiplyScalar(0.006);
        }

        acceleration.addScaledVector(sepSteer, 0.15);
        acceleration.addScaledVector(alignSteer, 0.06);
        acceleration.addScaledVector(cohSteer, 0.03);

        // State Engine (Flapping vs Gliding)
        sparrow.stateTimer -= 0.016;
        if (sparrow.stateTimer <= 0) {
          if (sparrow.flightState === 'flapping') {
            sparrow.flightState = 'gliding';
            sparrow.stateTimer = 1.5 + Math.random() * 2.5;
          } else {
            sparrow.flightState = 'flapping';
            sparrow.stateTimer = 1.2 + Math.random() * 2.0;
          }
        }

        // Apply physical state-dependent forces
        if (sparrow.flightState === 'flapping') {
          const forward = velocity.clone().normalize();
          acceleration.addScaledVector(forward, 0.0005);
          acceleration.y += 0.0003 + Math.sin(elapsedTime * 12 + phaseOffset) * 0.0003;
        } else {
          velocity.multiplyScalar(0.995);
          acceleration.y -= 0.0001;
        }

        // Steer back to screen boundaries dynamically
        const boundX = isMobile ? 2.5 : 10;
        const boundY = isMobile ? 3.0 : 4.5;
        const boundZ = 3;
        const steerForce = isMobile ? 0.006 : 0.003;
        if (Math.abs(group.position.x) > boundX) {
          acceleration.x += (group.position.x > 0 ? -steerForce : steerForce);
        }
        if (Math.abs(group.position.y) > boundY) {
          acceleration.y += (group.position.y > 0 ? -steerForce : steerForce);
        }
        if (group.position.z > 1 || group.position.z < -boundZ) {
          acceleration.z += (group.position.z > 1 ? -steerForce : steerForce);
        }

        // Apply acceleration & update position
        velocity.add(acceleration);
        const maxS = sparrow.speed * 1.3;
        if (velocity.length() > maxS) velocity.setLength(maxS);
        group.position.add(velocity);

        // Hard wrapping fallback to guarantee visibility on mobile
        if (group.position.x > boundX + 1.5) group.position.x = -(boundX + 1.2);
        if (group.position.x < -(boundX + 1.5)) group.position.x = boundX + 1.2;

        // Dynamic 3D rotation alignment based on movement vector
        const speed2D = Math.sqrt(velocity.x * velocity.x + velocity.z * velocity.z);
        const pitch = -Math.atan2(velocity.y, speed2D);
        const yaw = Math.atan2(velocity.x, velocity.z);
        
        group.rotation.y += (yaw - group.rotation.y) * 0.08;
        group.rotation.x += (pitch - group.rotation.x) * 0.08;
        group.rotation.z += (-velocity.x * 1.2 - group.rotation.z) * 0.08;

        // Wing flap speed configuration & joint sweeping gestures
        let wingAngleInner = 0;
        let wingAngleOuter = 0;
        let wingSweep = 0;

        let tailScaleX = 1.0;
        let tailAngleX = -0.08;
        let tailAngleY = -group.rotation.z * 0.45;
        let tailAngleZ = -group.rotation.z * 0.2;

        if (sparrow.flightState === 'flapping') {
          const flapFreq = 6;
          const flapCycle = elapsedTime * flapFreq + phaseOffset;
          
          // Majestic pigeon wing stroke
          wingAngleInner = Math.sin(flapCycle) * 0.75 - 0.15;
          wingAngleOuter = Math.sin(flapCycle - 0.7) * 0.5;
          wingSweep = Math.cos(flapCycle) * 0.15;

          tailScaleX = 0.95 + Math.max(0, -Math.sin(flapCycle)) * 0.35;
          tailAngleX = -0.08 + Math.cos(flapCycle) * 0.08;
        } else {
          // Stationary V-dihedral glide with gentle wind micro-flutter
          const microFlutter = Math.sin(elapsedTime * 12 + phaseOffset) * 0.015;
          wingAngleInner = 0.28 + microFlutter;
          wingAngleOuter = -0.15 - microFlutter;
          wingSweep = 0.16; // Sweep slightly back for aerodynamic glide

          tailScaleX = 1.3; // Fan out tail during glide
          tailAngleX = -0.04;
        }

        // Apply smooth transitions to wing joint rotations
        leftWing.rotation.z += (wingAngleInner - leftWing.rotation.z) * 0.1;
        rightWing.rotation.z += (-wingAngleInner - rightWing.rotation.z) * 0.1;

        leftWing.rotation.y += (wingSweep - leftWing.rotation.y) * 0.1;
        rightWing.rotation.y += (-wingSweep - rightWing.rotation.y) * 0.1;

        leftWingOuter.rotation.z += (wingAngleOuter - leftWingOuter.rotation.z) * 0.1;
        rightWingOuter.rotation.z += (-wingAngleOuter - rightWingOuter.rotation.z) * 0.1;

        // Apply dynamic tail scales and pitch/yaw rudder rotations
        if (sparrow.tail) {
          sparrow.tail.scale.x += (tailScaleX - sparrow.tail.scale.x) * 0.1;
          sparrow.tail.rotation.x += (tailAngleX - sparrow.tail.rotation.x) * 0.1;
          sparrow.tail.rotation.y += (tailAngleY - sparrow.tail.rotation.y) * 0.1;
          sparrow.tail.rotation.z += (tailAngleZ - sparrow.tail.rotation.z) * 0.1;
        }
      });

      // Animate floating twilight particles
      const posArr = particleGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3 + 1] += particleSpeeds[i] * 0.3; // drift upward slowly
        posArr[i * 3] += Math.sin(elapsedTime * 0.5 + i) * 0.0015;

        // Reset if drifted too high
        if (posArr[i * 3 + 1] > 6) {
          posArr[i * 3 + 1] = -6;
          posArr[i * 3] = (Math.random() - 0.5) * 18;
        }
      }
      particleGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // --- 9. RESIZE OBSERVER ---
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
        
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        
        renderer.setSize(width, height);
        renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio, 2));
      }
    });

    resizeObserver.observe(container);

    // --- 10. CLEANUP ON UNMOUNT ---
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      
      // Dispose materials & geometries cleanly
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
      className="absolute inset-0 w-full h-full pointer-events-none opacity-90 mix-blend-screen"
    />
  );
}
