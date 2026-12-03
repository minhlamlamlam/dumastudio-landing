import { useEffect, useState } from 'react';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';
import { LiquidMetal } from '@paper-design/shaders-react';

/*
 * The two WebGL effects of the site:
 *  - Gradient: slow silk-like shader gradient (github.com/ruucm/shadergradient)
 *  - LiquidLogo: the DU MA mark in liquid metal (github.com/paper-design/liquid-logo,
 *    shipped as LiquidMetal in @paper-design/shaders-react)
 * Both stop animating when the visitor asks for reduced motion.
 */

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(mq.matches);
    const on = () => setReduce(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduce;
}

export function Gradient({ variant = 'hero' }: { variant?: 'hero' | 'contact' }) {
  const reduce = useReducedMotion();
  const hero = variant === 'hero';
  return (
    <ShaderGradientCanvas
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      pixelDensity={1}
      fov={45}
      pointerEvents="none"
      lazyLoad
    >
      <ShaderGradient
        control="props"
        type="waterPlane"
        animate={reduce ? 'off' : 'on'}
        uTime={hero ? 9 : 4}
        uSpeed={0.1}
        uStrength={1.8}
        uDensity={hero ? 1.3 : 1.6}
        uFrequency={5.5}
        uAmplitude={0}
        color1="#F0602E"
        color2="#4A2A78"
        color3="#0A0A0B"
        positionX={0}
        positionY={0.1}
        positionZ={0}
        rotationX={0}
        rotationY={10}
        rotationZ={hero ? 130 : -40}
        cAzimuthAngle={180}
        cPolarAngle={110}
        cDistance={2.6}
        cameraZoom={1}
        lightType="3d"
        brightness={0.95}
        reflection={0.1}
        grain="on"
        grainBlending={0.25}
        enableTransition={false}
      />
    </ShaderGradientCanvas>
  );
}

export function LiquidLogo() {
  const reduce = useReducedMotion();
  return (
    <LiquidMetal
      image="/duma-mark.png"
      colorBack="#00000000"
      colorTint="#ffffff"
      repetition={2.2}
      softness={0.12}
      shiftRed={0.3}
      shiftBlue={0.3}
      distortion={0.07}
      contour={0.4}
      angle={70}
      shape="none"
      scale={1}
      fit="contain"
      speed={reduce ? 0 : 0.55}
      style={{ width: '100%', height: '100%' }}
    />
  );
}
