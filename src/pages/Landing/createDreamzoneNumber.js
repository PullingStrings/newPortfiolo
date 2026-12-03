function numeralShapes(THREE) {
  const zero = new THREE.Shape();
  zero.moveTo(-0.36, -0.5);
  zero.bezierCurveTo(-0.49, -0.5, -0.55, -0.39, -0.55, -0.23);
  zero.lineTo(-0.55, 0.23);
  zero.bezierCurveTo(-0.55, 0.39, -0.49, 0.5, -0.36, 0.5);
  zero.bezierCurveTo(-0.23, 0.5, -0.17, 0.39, -0.17, 0.23);
  zero.lineTo(-0.17, -0.23);
  zero.bezierCurveTo(-0.17, -0.39, -0.23, -0.5, -0.36, -0.5);
  const hole = new THREE.Path();
  hole.moveTo(-0.36, -0.385);
  hole.bezierCurveTo(-0.31, -0.385, -0.3, -0.33, -0.3, -0.23);
  hole.lineTo(-0.3, 0.23);
  hole.bezierCurveTo(-0.3, 0.33, -0.31, 0.385, -0.36, 0.385);
  hole.bezierCurveTo(-0.41, 0.385, -0.42, 0.33, -0.42, 0.23);
  hole.lineTo(-0.42, -0.23);
  hole.bezierCurveTo(-0.42, -0.33, -0.41, -0.385, -0.36, -0.385);
  zero.holes.push(hole);

  const one = new THREE.Shape();
  one.moveTo(-0.06, 0.27);
  one.quadraticCurveTo(0.1, 0.32, 0.19, 0.49);
  one.lineTo(0.32, 0.49);
  one.lineTo(0.32, -0.49);
  one.lineTo(0.19, -0.49);
  one.lineTo(0.19, 0.3);
  one.quadraticCurveTo(0.07, 0.2, -0.06, 0.16);
  one.closePath();
  return [zero, one];
}

// Foil balloon study: a very thin core with a deep, rounded bevel creates
// the inflated profile. Both numerals retain their sealed perimeter.
export function createDreamzoneNumber(element) {
  const text = element?.querySelector('[data-number-text]');
  if (!text) return { setAngle() {}, dispose() {} };

  let disposed = false;
  let renderer, observer, canvas, mesh, scene, camera, environment;
  let ready = false;
  let angle = 0;
  const geometries = [];
  const materials = [];

  const showText = () => {
    text.style.visibility = '';
    if (canvas) canvas.style.visibility = 'hidden';
  };
  const render = () => {
    if (!ready || disposed) return;
    try {
      // Preserve the approved orientation and reversible GSAP scroll rotation.
      mesh.rotation.set(0, angle + Math.PI / 4, Math.PI / -8, 'ZYX');
      renderer.render(scene, camera);
      canvas.style.visibility = 'visible';
      text.style.visibility = 'hidden';
    } catch {
      ready = false;
      showText();
    }
  };
  const release = () => {
    ready = false;
    showText();
    observer?.disconnect();
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    environment?.dispose();
    renderer?.dispose();
    canvas?.remove();
  };

  async function init() {
    try {
      const [THREE, { RoomEnvironment }] = await Promise.all([
        import('three'),
        import('three/addons/environments/RoomEnvironment.js'),
      ]);
      await document.fonts.ready;
      if (disposed) return;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      canvas = renderer.domElement;
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText =
        'position:absolute;pointer-events:none;visibility:hidden;max-width:none;';
      element.appendChild(canvas);
      canvas.addEventListener('webglcontextlost', (event) => {
        event.preventDefault();
        ready = false;
        showText();
      });

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 100);
      camera.position.z = 10;
      // Studio reflections give the orange foil its bright, broad highlights.
      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      try {
        environment = pmrem.fromScene(room, 0.04);
        scene.environment = environment.texture;
      } finally {
        room.dispose();
        pmrem.dispose();
      }

      const foil = new THREE.MeshPhysicalMaterial({
        color: '#ff4b12',
        metalness: 0.72,
        roughness: 0.23,
        clearcoat: 0.85,
        clearcoatRoughness: 0.16,
        envMapIntensity: 1.35,
      });
      const seamMaterial = new THREE.MeshStandardMaterial({
        color: '#e43b08',
        metalness: 0.55,
        roughness: 0.36,
      });
      materials.push(foil, seamMaterial);
      const group = new THREE.Group();
      const shapes = numeralShapes(THREE);
      for (const [index, shape] of shapes.entries()) {
        const geometry = new THREE.ExtrudeGeometry(shape, {
          depth: 0.008,
          bevelEnabled: true,
          bevelSize: 0.032,
          bevelThickness: 0.092,
          bevelSegments: 18,
          curveSegments: 32,
          steps: 1,
        });
        // The geometry retains the original closed contours and the zero's hole.
        geometries.push(geometry);
        const body = new THREE.Mesh(geometry, foil);
        const digit = new THREE.Group();
        digit.add(body);
        // A very fine welded foil seam follows the middle of each perimeter.
        for (const contour of [shape, ...shape.holes]) {
          const points = contour.getSpacedPoints(96);
          const vertices = points.map((point) => new THREE.Vector3(point.x, point.y, 0.004));
          const curve = new THREE.CatmullRomCurve3(vertices.slice(0, -1), true);
          const seam = new THREE.TubeGeometry(curve, 128, 0.0018, 5, true);
          geometries.push(seam);
          digit.add(new THREE.Mesh(seam, seamMaterial));
        }
        if (index === 1) {
          digit.position.x = 0.025;
          digit.rotation.z = -0.035;
        }
        group.add(digit);
      }
      const box = new THREE.Box3().setFromObject(group);
      const bounds = box.getSize(new THREE.Vector3());
      group.position.sub(box.getCenter(new THREE.Vector3()));
      mesh = new THREE.Group();
      mesh.add(group);
      scene.add(mesh);

      scene.add(new THREE.HemisphereLight(0xfff4e8, 0x9a5030, 0.75));
      const key = new THREE.DirectionalLight(0xfff8ed, 2.1);
      key.position.set(-3, 4, 5);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xffffff, 0.65);
      fill.position.set(4, 0, -4);
      scene.add(fill);

      const resize = () => {
        if (disposed) return;
        const width = element.offsetWidth;
        const height = element.offsetHeight;
        if (!width || !height) return;
        const pad = Math.ceil(height / 2);
        const w = width + pad * 2;
        const h = height + pad * 2;
        mesh.scale.setScalar(height / bounds.y);
        camera.left = -w / 2;
        camera.right = w / 2;
        camera.top = h / 2;
        camera.bottom = -h / 2;
        camera.position.z = Math.max(w, h) * 2;
        camera.far = camera.position.z * 3;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        Object.assign(canvas.style, {
          left: -pad + 'px',
          top: -pad + 'px',
          width: w + 'px',
          height: h + 'px',
        });
        ready = true;
        render();
      };
      observer = new ResizeObserver(resize);
      observer.observe(element);
      resize();
    } catch {
      release();
    }
  }

  void init();
  return {
    setAngle(value) {
      angle = value;
      render();
    },
    dispose() {
      disposed = true;
      release();
    },
  };
}
