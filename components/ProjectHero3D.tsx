"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ProjectsHero3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    const updatePositionForViewport = () => {
      group.position.x = window.innerWidth >= 768 ? 1.85 : 0.8;
      group.position.y = window.innerWidth >= 768 ? 0.35 : 0.6;
      const scale = window.innerWidth >= 768 ? 1 : 0.65;
      group.scale.setScalar(scale);
    };
    updatePositionForViewport();
    scene.add(group);

    // Khối đa diện wireframe
    const geo = new THREE.IcosahedronGeometry(1.35, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const wireframeMesh = new THREE.Mesh(geo, wireMat);
    group.add(wireframeMesh);

    // Các hạt node tại các đỉnh
    const posAttr = geo.attributes.position;
    const nodePoints: number[] = [];
    for (let i = 0; i < posAttr.count; i++) {
      nodePoints.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
    }
    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(nodePoints, 3)
    );
    const nodesMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.065,
      transparent: true,
      opacity: 0.85,
    });
    const nodes = new THREE.Points(nodesGeo, nodesMat);
    group.add(nodes);

    const targetRot = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRot.y = nx * 0.45;
      targetRot.x = ny * 0.35;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updatePositionForViewport();
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      group.rotation.y +=
        (targetRot.y + elapsed * 0.14 - group.rotation.y) * 0.04;
      group.rotation.x +=
        (targetRot.x + Math.sin(elapsed * 0.5) * 0.08 - group.rotation.x) *
        0.04;

      wireframeMesh.rotation.z = elapsed * 0.05;
      nodes.rotation.z = elapsed * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      geo.dispose();
      wireMat.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}