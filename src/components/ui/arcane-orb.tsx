import React, { useState, useEffect, useRef } from 'react';

declare global {
  interface Window {
    THREE: any;
  }
}

export interface ArcaneOrbProps {
  className?: string;
  hue?: number;
  speed?: number;
  intensity?: number;
}

export const ArcaneOrb: React.FC<ArcaneOrbProps> = ({
  className,
  hue = 55, // Yellow neon
  speed = 0.5,
  intensity = 1.0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLibLoaded, setIsLibLoaded] = useState(false);

  useEffect(() => {
    if (window.THREE) {
      setIsLibLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.async = true;
    script.onload = () => setIsLibLoaded(true);
    document.body.appendChild(script);
    return () => {
      if (script.parentNode) document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (!isLibLoaded || !canvasRef.current) return;

    const THREE = window.THREE;
    const canvas = canvasRef.current;
    let scene: any, camera: any, renderer: any, mesh: any, uniforms: any, animationId: number;

    const vertexShader = `void main() { gl_Position = vec4(position, 1.0); }`;

    const fragmentShader = `precision highp float;
      uniform vec2 resolution;
      uniform float time;
      uniform vec2 mouse;
      uniform float hue;
      uniform float speed;
      uniform float intensity;
      uniform vec3 backgroundColor;

      vec3 hsv2rgb(vec3 c) {
        vec3 rgb = clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0, 0.0, 1.0);
        return c.z * mix(vec3(1.0), rgb, c.y);
      }

      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy));
        vec2 x0 = v - i + dot(i, C.xx);
        vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = mod(((i.y + vec3(0.0, i1.y, 1.0)) * 34.0 + 1.0) * (i.x + vec3(0.0, i1.x, 1.0)), 289.0);
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m; m = m*m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        vec2 mouse_uv = (mouse * 2.0 - 1.0);
        mouse_uv.y *= -1.0;
        float t = time * speed;

        float dist = distance(uv, mouse_uv);
        float orb = smoothstep(0.3, 0.28, dist) - smoothstep(0.28, 0.25, dist);
        float orb_glow = smoothstep(0.5, 0.0, dist) * 0.5;

        float angle = atan(uv.y - mouse_uv.y, uv.x - mouse_uv.x);
        float vortex = snoise(vec2(angle * 2.0, dist * 4.0 - t)) * 0.5 + 0.5;
        vortex = smoothstep(0.6, 1.0, vortex) * smoothstep(1.5, 0.2, dist);

        float value = (orb + orb_glow + vortex) * intensity;
        vec3 hsv = vec3(hue / 360.0, 0.9, value);
        vec3 color = hsv2rgb(hsv);

        gl_FragColor = vec4(mix(backgroundColor, color, value), 1.0);
      }`;

    const parseThemeBackground = () => {
      return new THREE.Color(0x1a1a1a);
    };

    const initScene = () => {
      scene = new THREE.Scene();
      renderer = new THREE.WebGLRenderer({ canvas });
      renderer.setPixelRatio(window.devicePixelRatio);
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      // Center mouse position on mobile for centered orb effect
      const isMobile = window.innerWidth < 768;
      
      uniforms = {
        resolution: { value: [window.innerWidth, window.innerHeight] },
        time: { value: 0.0 },
        mouse: { value: isMobile ? [0.5, 0.5] : [0.5, 0.5] },
        hue: { value: hue },
        speed: { value: speed },
        intensity: { value: intensity },
        backgroundColor: { value: parseThemeBackground() },
      };

      const geometry = new THREE.PlaneGeometry(2, 2);
      const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });
      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      handleResize();
    };

    const animate = () => {
      uniforms.time.value += 0.01;
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    function handleResize() {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      uniforms.resolution.value = [window.innerWidth, window.innerHeight];
    }

    function handleMouseMove(event: MouseEvent) {
      // Keep centered on mobile, follow mouse on desktop
      const isMobile = window.innerWidth < 768;
      if (!isMobile) {
        uniforms.mouse.value = [
          event.clientX / window.innerWidth,
          1.0 - event.clientY / window.innerHeight,
        ];
      }
    }
    
    function handleTouchMove(event: TouchEvent) {
      // Keep orb centered on touch devices
      uniforms.mouse.value = [0.5, 0.5];
    }

    initScene();
    animate();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (mesh) {
        scene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      renderer.dispose();
    };
  }, [isLibLoaded, hue, speed, intensity]);

  return (
    <div className={className} style={{ width: '100%', height: '100%', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        Your browser does not support the canvas element.
      </canvas>
    </div>
  );
};
