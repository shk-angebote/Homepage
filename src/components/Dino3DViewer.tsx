import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, Flame, Sparkles, AlertCircle } from 'lucide-react';

interface Dino3DViewerProps {
  dinoId: string; // 'raptor', 'trex', 'triceratops', 'pterosaur', 'spinosaurus', 'ankylosaurus'
  dinoName: string;
  lang: string;
}

export const Dino3DViewer: React.FC<Dino3DViewerProps> = ({ dinoId, dinoName, lang }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [modelLoaded, setModelLoaded] = useState<boolean>(false);
  const [loadingError, setLoadingError] = useState<boolean>(false);

  const fallbackTexts: Record<string, string> = {
    de: '3D-Modell in Vorbereitung (wird unter public/assets/models/ geladen)',
    en: '3D Model in preparation (loading from public/assets/models/)',
    tr: '3D Model hazırlık aşamasında (public/assets/models/ konumundan yüklenecek)',
    fr: 'Modèle 3D en préparation (chargement depuis public/assets/models/)',
    pl: 'Model 3D w przygotowaniu (ładowanie z public/assets/models/)',
    nl: '3D Model in voorbereiding (wordt geladen uit public/assets/models/)',
    ko: '3D 모델 준비 중 (public/assets/models/ 경로에서 로드 예정)',
    zh: '3D 模型准备中（将从 public/assets/models/ 加载）',
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c0a09); // Stone 950 dark volcanic

    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 2, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.0;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffedd5, 1.2); // Warm amber ambient
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xf59e0b, 2.5); // Amber sun
    dirLight.position.set(5, 10, 7);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0xe11d48, 1.5); // Volcanic red rim
    rimLight.position.set(-5, -2, -5);
    scene.add(rimLight);

    // Procedural placeholder mesh (rotating glowing crystal/geode monolith) until GLTF model is placed
    const group = new THREE.Group();
    const geo = new THREE.IcosahedronGeometry(1.2, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.3,
      metalness: 0.8,
      wireframe: false,
    });
    const placeholderMesh = new THREE.Mesh(geo, mat);
    group.add(placeholderMesh);

    // Inner glowing core
    const coreGeo = new THREE.SphereGeometry(0.6, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);
    scene.add(group);

    // Attempt loading actual GLTF model
    const loader = new GLTFLoader();
    const modelPath = `./assets/models/${dinoId}.glb`;

    let activeModel: THREE.Object3D | null = null;

    loader.load(
      modelPath,
      (gltf: any) => {
        if (gltf && gltf.scene) {
          scene.remove(group); // Remove placeholder
          activeModel = gltf.scene;
          activeModel!.scale.set(1.5, 1.5, 1.5);
          activeModel!.position.set(0, -0.5, 0);
          scene.add(activeModel!);
          setModelLoaded(true);
          setLoadingError(false);
        }
      },
      undefined,
      (error: any) => {
        // Fallback gracefully to placeholder with volcanic styling
        setLoadingError(true);
        setModelLoaded(false);
      }
    );

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      if (!activeModel) {
        group.rotation.y += 0.005;
      }
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [dinoId]);

  return (
    <div className="relative w-full h-[320px] sm:h-[380px] bg-stone-950 rounded-2xl border border-stone-800 overflow-hidden flex flex-col items-center justify-center shadow-inner">
      {/* 3D Canvas mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Volcanic ambient glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Overlay Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-stone-900/90 border border-stone-800 backdrop-blur text-xs font-mono text-amber-400 shadow-md">
        <Box className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: '8s' }} />
        <span>3D Viewer ({dinoName})</span>
      </div>

      {/* Status Notice if using procedural fallback */}
      {loadingError && (
        <div className="absolute bottom-4 inset-x-4 z-10 p-3 rounded-xl bg-stone-900/90 border border-amber-500/30 backdrop-blur text-center shadow-lg">
          <div className="flex items-center justify-center gap-2 text-amber-400 text-xs font-bold mb-0.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{fallbackTexts[lang] || fallbackTexts['de']}</span>
          </div>
          <p className="text-[11px] text-stone-400 font-mono">./assets/models/{dinoId}.glb</p>
        </div>
      )}
    </div>
  );
};
