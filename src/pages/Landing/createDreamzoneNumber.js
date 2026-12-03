// Dreamzone: solid, matte orange numeral, scrubbed by the existing GSAP timeline.
// Hand-shaped condensed outlines preserve the editorial silhouette without a font download.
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
  hole.bezierCurveTo(-0.31, -0.385, -0.30, -0.33, -0.30, -0.23);
  hole.lineTo(-0.30, 0.23);
  hole.bezierCurveTo(-0.30, 0.33, -0.31, 0.385, -0.36, 0.385);
  hole.bezierCurveTo(-0.41, 0.385, -0.42, 0.33, -0.42, 0.23);
  hole.lineTo(-0.42, -0.23);
  hole.bezierCurveTo(-0.42, -0.33, -0.41, -0.385, -0.36, -0.385);
  zero.holes.push(hole);
  const one = new THREE.Shape();
  one.moveTo(-0.06, 0.27);
  one.quadraticCurveTo(0.10, 0.32, 0.19, 0.49);
  one.lineTo(0.32, 0.49);
  one.lineTo(0.32, -0.49);
  one.lineTo(0.19, -0.49);
  one.lineTo(0.19, 0.30);
  one.quadraticCurveTo(0.07, 0.20, -0.06, 0.16);
  one.closePath();
  return [zero, one];
}

export function createDreamzoneNumber(element) {
  const text = element?.querySelector('[data-number-text]');
  if (!text) return { setAngle() {}, dispose() {} };

  let disposed = false;
  let renderer, geometry, front, sides, observer, canvas, mesh, scene, camera;
  let ready = false;
  let angle = 0;
  const showText = () => {
    text.style.visibility = '';
    if (canvas) canvas.style.visibility = 'hidden';
  };
  const render = () => {
    if (!ready || disposed) return;
    try {
      mesh.rotation.y = angle;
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
    geometry?.dispose();
    front?.dispose();
    sides?.dispose();
    renderer?.dispose();
    canvas?.remove();
  };

  async function init() {
    try {
      const THREE = await import('three');
      await document.fonts.ready;
      if (disposed) return;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      canvas = renderer.domElement;
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText = 'position:absolute;pointer-events:none;visibility:hidden;max-width:none;';
      element.appendChild(canvas);
      canvas.addEventListener('webglcontextlost', (event) => {
        event.preventDefault();
        ready = false;
        showText();
      });
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 100);
      camera.position.z = 10;

      // A real mesh with a hollow zero, front/back caps and continuous sidewalls.
      geometry = new THREE.ExtrudeGeometry(numeralShapes(THREE), {
        depth: 0.16,
        bevelEnabled: true,
        bevelSize: 0.006,
        bevelThickness: 0.006,
        bevelSegments: 2,
        curveSegments: 24,
        steps: 1,
      });
      geometry.center();
      geometry.computeBoundingBox();
      const bounds = geometry.boundingBox.getSize(new THREE.Vector3());
      const color = getComputedStyle(element).color;
      front = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0 });
      sides = new THREE.MeshStandardMaterial({ color: '#cf370b', roughness: 0.92, metalness: 0 });
      mesh = new THREE.Mesh(geometry, [front, sides]);
      scene.add(mesh);
      scene.add(new THREE.HemisphereLight(0xfff4e8, 0x9a5030, 2.0));
      const key = new THREE.DirectionalLight(0xfff9f0, 2.0);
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
        const pad = Math.ceil(Math.max(width, height) * 0.16);
        const w = width + pad * 2;
        const h = height + pad * 2;
        const scaleX = width / bounds.x;
        const scaleY = height / bounds.y;
        mesh.scale.set(scaleX, scaleY, scaleY);
        // World units use CSS pixels, with enough depth clearance for the full turn.
        camera.left = -w / 2;
        camera.right = w / 2;
        camera.top = h / 2;
        camera.bottom = -h / 2;
        camera.position.z = Math.max(w, h) * 2;
        camera.far = camera.position.z * 3;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        Object.assign(canvas.style, {
          left: -pad + 'px', top: -pad + 'px',
          width: w + 'px', height: h + 'px',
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
