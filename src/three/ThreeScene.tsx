import { ThreeCanvas } from '@free-motion/three';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'freemotion';

import { Enter, Glow } from '../components';
import { colors, fonts } from '../theme';


export const THREE_SCENE_DURATION = 180;

const CUBES = 12;
const RADIUS = 2.6;
const palette = [colors.pink, colors.amber, colors.cyan, colors.green, colors.violet];

/** A torus knot in the middle: it springs in, then turns at a constant speed. */
const Knot = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 12 } });
  return (
    <mesh rotation={[frame / 50, frame / 35, 0]} scale={scale}>
      <torusKnotGeometry args={[0.9, 0.28, 220, 32]} />
      <meshStandardMaterial color={colors.pink} metalness={0.35} roughness={0.25} />
    </mesh>
  );
};

/** Cubes on a ring around the knot. Each one pops in a few frames after the previous one and bobs on its own phase. */
const Ring = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <group rotation={[0.35, frame / 90, 0]}>
      {Array.from({ length: CUBES }, (_, i) => {
        const angle = (i / CUBES) * Math.PI * 2;
        const scale = spring({ frame, fps, delay: 10 + i * 3, config: { damping: 10 } }) * 0.38;
        const bob = Math.sin(frame / 12 + i) * 0.25;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * RADIUS, bob, Math.sin(angle) * RADIUS]}
            rotation={[frame / 20 + i, frame / 25, 0]}
            scale={scale}
          >
            <boxGeometry />
            <meshStandardMaterial color={palette[i % palette.length]} roughness={0.4} />
          </mesh>
        );
      })}
    </group>
  );
};

/** The camera pulls back from the knot during the first two seconds. */
const Scene = () => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, 60], [4.5, 7], { easing: Easing.out(Easing.cubic), extrapolateRight: 'clamp' });
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 2]} intensity={25} color={colors.cyan} />
      <group position={[0, 0, -z + 7]}>
        <Knot />
        <Ring />
      </group>
    </>
  );
};

export const ThreeScene = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: colors.background, fontFamily: fonts.sans }}>
      <Glow />
      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 7], fov: 45 }} gl={{ alpha: true, antialias: true }}>
          <Scene />
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill style={{ padding: 72, justifyContent: 'flex-end', pointerEvents: 'none' }}>
        <Enter delay={30}>
          <div style={{ fontFamily: fonts.mono, fontSize: 24, color: colors.amber }}>@free-motion/three</div>
          <div style={{ marginTop: 12, fontSize: 56, fontWeight: 700, letterSpacing: -1.5, color: colors.text }}>
            React Three Fiber, driven by the frame.
          </div>
        </Enter>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
