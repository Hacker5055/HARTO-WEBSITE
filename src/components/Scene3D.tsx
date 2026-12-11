import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SPRITES, type SpriteName } from "./sprites";

type Variant = "hero" | "join";

const matCache = new Map<string, THREE.MeshLambertMaterial>();
const getMat = (color: string) => {
  let m = matCache.get(color);
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color });
    matCache.set(color, m);
  }
  return m;
};

const edgeMat = new THREE.LineBasicMaterial({ color: 0x0a0716, transparent: true, opacity: 0.5 });

/** Turn a pixel sprite into a chunky extruded voxel model. */
function voxelize(name: SpriteName, depth = 1.2, scale = 0.35): THREE.Group {
  const sprite = SPRITES[name] as { rows: string[]; palette: Record<string, string> };
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(1, 1, depth);
  const edges = new THREE.EdgesGeometry(geo);
  const h = sprite.rows.length;
  const w = sprite.rows[0].length;
  sprite.rows.forEach((row, r) => {
    for (let c = 0; c < w; c++) {
      const ch = row[c];
      if (ch === ".") continue;
      const m = new THREE.Mesh(geo, getMat(sprite.palette[ch] ?? "#ffffff"));
      m.position.set(c - (w - 1) / 2, (h - 1) / 2 - r, 0);
      m.add(new THREE.LineSegments(edges, edgeMat));
      g.add(m);
    }
  });
  g.scale.setScalar(scale);
  return g;
}

type Floater = {
  obj: THREE.Object3D;
  base: THREE.Vector3;
  bob: number;
  speed: number;
  phase: number;
  spin: THREE.Vector3;
  orbit?: { r: number; speed: number; phase: number };
};

export function Scene3D({ variant = "hero", className = "" }: { variant?: Variant; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "low-power" });
    } catch {
      return; // WebGL not available: the page still works without the 3D layer
    }
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x100c24, 15, 36);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 1.1, 16);

    scene.add(new THREE.AmbientLight(0xb9a9ff, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 7, 9);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6ce5e8, 1.4);
    rim.position.set(-7, -2, 5);
    scene.add(rim);
    const warm = new THREE.DirectionalLight(0xd6ff4f, 0.8);
    warm.position.set(6, -4, -3);
    scene.add(warm);

    const rig = new THREE.Group();
    scene.add(rig);
    const floaters: Floater[] = [];

    type Opts = {
      bob?: number;
      speed?: number;
      phase?: number;
      spin?: [number, number, number];
      orbit?: { r: number; speed: number; phase: number };
    };
    const add = (obj: THREE.Object3D, pos: [number, number, number], o: Opts = {}) => {
      obj.position.set(...pos);
      rig.add(obj);
      floaters.push({
        obj,
        base: new THREE.Vector3(...pos),
        bob: o.bob ?? 0.25,
        speed: o.speed ?? 1,
        phase: o.phase ?? Math.random() * 6,
        spin: new THREE.Vector3(...(o.spin ?? [0, 0.5, 0])),
        orbit: o.orbit,
      });
    };

    const wire = (geo: THREE.BufferGeometry, color: number, opacity = 0.9) =>
      new THREE.LineSegments(
        new THREE.WireframeGeometry(geo),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
      );

    if (variant === "hero") {
      add(voxelize("controller", 1.6, 0.3), [3.7, 3.7, 0.6], { spin: [0, 0.6, 0], bob: 0.3, phase: 0 });
      add(voxelize("invader", 1.4, 0.32), [-3.9, -2.3, 0.5], { spin: [0, -0.7, 0], bob: 0.35, phase: 1.4 });
      add(voxelize("gem", 1.6, 0.34), [4.4, -2.6, 0.8], { spin: [0, 1.1, 0], bob: 0.3, phase: 2.2 });
      add(voxelize("heart", 1.5, 0.3), [-4.3, 2.6, 0.6], { spin: [0, 0.9, 0], bob: 0.3, phase: 3.1 });
      add(voxelize("coin", 1.2, 0.26), [5.0, 0.5, 0.2], { spin: [0, 2.2, 0], bob: 0.25, phase: 0.7 });
      add(voxelize("ghost", 1.3, 0.28), [-5.0, -0.2, 0.2], { spin: [0, 0.5, 0.0], bob: 0.35, phase: 4.1 });

      const ico = wire(new THREE.IcosahedronGeometry(4.9, 1), 0xd6ff4f, 0.8);
      add(ico, [0, 0.2, -3.5], { spin: [0.12, 0.2, 0.05], bob: 0.1 });
      const ring = wire(new THREE.TorusGeometry(4.5, 0.12, 4, 28), 0x6ce5e8, 0.9);
      ring.rotation.set(1.15, 0.2, 0);
      add(ring, [0, 0, -1.2], { spin: [0, 0, 0.3], bob: 0.05 });
      const ring2 = wire(new THREE.TorusGeometry(5.6, 0.1, 4, 32), 0xa68bff, 0.85);
      ring2.rotation.set(-0.9, 0.4, 0);
      add(ring2, [0, 0, -2], { spin: [0, 0, -0.2], bob: 0.05 });
    } else {
      const inv = voxelize("invader", 1.8, 0.62);
      add(inv, [0, 0.5, 0], { spin: [0, 0.55, 0], bob: 0.35, phase: 0 });
      (["heart", "gem", "coin", "heart", "gem"] as SpriteName[]).forEach((n, i) => {
        add(voxelize(n, 1.4, 0.26), [0, 0, 0], {
          spin: [0, 1.2, 0],
          bob: 0.25,
          phase: i,
          orbit: { r: 4.4 + (i % 2) * 0.8, speed: 0.45 + i * 0.05, phase: (i / 5) * Math.PI * 2 },
        });
      });
      const ico = wire(new THREE.OctahedronGeometry(4.4, 1), 0xa68bff, 0.8);
      add(ico, [0, 0.4, -3], { spin: [0.15, 0.25, 0], bob: 0.1 });
      const ring = wire(new THREE.TorusGeometry(3.9, 0.1, 4, 28), 0xd6ff4f, 0.9);
      ring.rotation.set(1.3, 0, 0.3);
      add(ring, [0, 0.4, -0.5], { spin: [0, 0, 0.35], bob: 0.05 });
    }

    // Floating loose cubes
    const palette = [0xa68bff, 0x6ce5e8, 0xd6ff4f, 0xff6b91, 0xe9e2ff];
    const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
    const cubeEdges = new THREE.EdgesGeometry(cubeGeo);
    const count = variant === "hero" ? 16 : 12;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(cubeGeo, getMat("#" + palette[i % palette.length].toString(16).padStart(6, "0")));
      m.add(new THREE.LineSegments(cubeEdges, edgeMat));
      const s = 0.22 + Math.random() * 0.42;
      m.scale.setScalar(s);
      const ang = Math.random() * Math.PI * 2;
      const rad = 5.2 + Math.random() * 2.6;
      add(m, [Math.cos(ang) * rad * 1.1, Math.sin(ang) * rad * 0.62, -2 + Math.random() * 4], {
        spin: [Math.random() * 1.2, Math.random() * 1.6, Math.random() * 0.8],
        bob: 0.3 + Math.random() * 0.3,
        speed: 0.6 + Math.random(),
      });
    }

    // Stars (square pixels)
    const starCount = 140;
    const sp = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 24;
      sp[i * 3 + 1] = (Math.random() - 0.5) * 16;
      sp[i * 3 + 2] = -6 - Math.random() * 6;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    const stars = new THREE.Points(
      sg,
      new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.8 }),
    );
    scene.add(stars);

    // Retro scrolling grid floor
    const grid = new THREE.GridHelper(44, 44, 0xa68bff, 0x5a4aa8);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.55;
    grid.position.y = variant === "hero" ? -4.7 : -4.3;
    grid.position.z = -4;
    scene.add(grid);

    // --- sizing: render at low resolution and let CSS upscale it into chunky pixels
    const PIXEL = window.innerWidth < 640 ? 3 : 4;
    const resize = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setPixelRatio(1);
      renderer.setSize(Math.max(1, Math.floor(w / PIXEL)), Math.max(1, Math.floor(h / PIXEL)), false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // --- pointer parallax
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    // --- loop (paused when off-screen)
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) {
        clock.getDelta();
        return;
      }
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      rig.rotation.y = cur.x * 0.35;
      rig.rotation.x = cur.y * 0.18;
      camera.position.x = cur.x * 0.8;
      camera.position.y = 1.1 - cur.y * 0.5;
      camera.lookAt(0, 0, 0);

      for (const f of floaters) {
        if (f.orbit) {
          const a = t * f.orbit.speed + f.orbit.phase;
          f.obj.position.set(Math.cos(a) * f.orbit.r, f.base.y + Math.sin(t * f.speed + f.phase) * f.bob + Math.sin(a) * 0.8, Math.sin(a) * f.orbit.r * 0.6);
        } else {
          f.obj.position.y = f.base.y + Math.sin(t * f.speed + f.phase) * f.bob;
        }
        f.obj.rotation.x += f.spin.x * dt;
        f.obj.rotation.y += f.spin.y * dt;
        f.obj.rotation.z += f.spin.z * dt;
      }
      // keep voxel models from tipping over: wobble instead of tumble
      grid.position.z = -4 + ((t * 1.2) % 1);
      stars.rotation.z = Math.sin(t * 0.1) * 0.05;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      ro.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
      });
      renderer.dispose();
    };
  }, [variant]);

  return <canvas ref={canvasRef} className={`scene-canvas ${className}`} aria-hidden="true" />;
}
