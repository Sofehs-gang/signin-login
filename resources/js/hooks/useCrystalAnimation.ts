import { useEffect, useRef, useCallback } from 'react';

/**
 * Handles the crystal float loop, mouse parallax, and the submit "pulse".
 * Returns a triggerSubmit() you can call from the form.
 */
export function useCrystalAnimation() {
  const floatRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  // Float animation
  useEffect((): (() => void) => {
    const animate = (): void => {
      floatRef.current += 0.008;
      const y: number = Math.sin(floatRef.current) * 6;
      const rot: number = Math.sin(floatRef.current * 0.7) * 1.5;
      const crystal: HTMLElement | null = document.getElementById('crystal');
      if (crystal) {
        crystal.style.transform = `translateY(${y}px) rotate(${rot}deg)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return (): void => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Mouse parallax
  useEffect((): (() => void) => {
    const handleMouseMove = (e: MouseEvent): void => {
      const cx: number = window.innerWidth / 2;
      const cy: number = window.innerHeight / 2;
      const dx: number = ((e.clientX - cx) / cx) * 4;
      const dy: number = ((e.clientY - cy) / cy) * 4;
      const container: HTMLElement | null = document.getElementById('crystalContainer');
      if (container) {
        container.style.transform = `perspective(400px) rotateY(${dx}deg) rotateX(${-dy}deg)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return (): void => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const triggerSubmit = useCallback((): void => {
    const crystal: HTMLElement | null = document.getElementById('crystal');
    if (!crystal) return;
    crystal.style.transform = 'translateY(-12px) scale(1.08)';
    const light = crystal.querySelector('.crystal-light');
    const halo = crystal.querySelector('.crystal-halo') as HTMLElement | null;
    if (light instanceof HTMLElement) light.style.opacity = '1';
    if (halo) { halo.style.width = '260px'; halo.style.height = '260px'; }
    setTimeout((): void => {
      crystal.style.transform = '';
      if (light instanceof HTMLElement) light.style.opacity = '';
      if (halo) { halo.style.width = ''; halo.style.height = ''; }
    }, 800);
  }, []);

  return { triggerSubmit };
}
