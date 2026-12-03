// The DOM numeral remains the source of truth and the fallback.
// A transparent Three.js plane uses the same font, colour and sizing.
export function createDreamzoneNumber(element) {
  const text = element.querySelector('[data-number-text]');
  if (!text) return { setAngle() {}, dispose() {} };

  let disposed = false;
  let renderer, texture, geometry, material, observer, canvas, mesh, scene, camera;
  let angle = 0;
  let ready = false;
  const showText = () => {
    text.style.visibility = '';
    if (canvas) canvas.style.visibility = 'hidden';
  };
  const render = () => {
    if (!ready || disposed) return;
    // At rest, use the original typography, not a rasterised approximation.
    if (Math.abs(angle) < 0.012) {
      showText();
      return;
    }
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
    texture?.dispose();
    geometry?.dispose();
    material?.dispose();
    renderer?.dispose();
    canvas?.remove();
  };

  async function init() {
    try {
      const THREE = await import('three');
      const computed = getComputedStyle(element);
      const font = [computed.fontWeight, computed.fontSize, computed.fontFamily].join(' ');
      await document.fonts.load(font, text.textContent);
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
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 2000);
      camera.position.z = 1000;
      material = new THREE.MeshBasicMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      geometry = new THREE.PlaneGeometry(1, 1);
      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const resize = () => {
        if (disposed) return;
        const width = element.offsetWidth;
        const height = element.offsetHeight;
        if (!width || !height) return;
        const style = getComputedStyle(element);
        const pad = Math.ceil(parseFloat(style.fontSize) * 0.22);
        const w = width + pad * 2;
        const h = height + pad * 2;
        const bitmap = document.createElement('canvas');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        bitmap.width = Math.ceil(w * dpr);
        bitmap.height = Math.ceil(h * dpr);
        const ctx = bitmap.getContext('2d');
        if (!ctx) return;
        ctx.scale(dpr, dpr);
        ctx.font = [style.fontWeight, style.fontSize, style.fontFamily].join(' ');
        ctx.fillStyle = style.color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        if ('letterSpacing' in ctx) ctx.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
        const metrics = ctx.measureText(text.textContent);
        const ascent = metrics.fontBoundingBoxAscent ?? metrics.actualBoundingBoxAscent;
        const descent = metrics.fontBoundingBoxDescent ?? metrics.actualBoundingBoxDescent;
        ctx.fillText(text.textContent, w / 2, h / 2 + (ascent - descent) / 2);
        texture?.dispose();
        texture = new THREE.CanvasTexture(bitmap);
        texture.colorSpace = THREE.SRGBColorSpace;
        material.map = texture;
        material.needsUpdate = true;
        mesh.scale.set(w, h, 1);
        camera.left = -w / 2;
        camera.right = w / 2;
        camera.top = h / 2;
        camera.bottom = -h / 2;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        Object.assign(canvas.style, { left: -pad + 'px', top: -pad + 'px', width: w + 'px', height: h + 'px' });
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
