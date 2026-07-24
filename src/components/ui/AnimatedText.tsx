import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const AnimatedText: React.FC<{
  text: string;
  delay?: number;
  className?: string;
}> = ({ text, delay = 0, className = '' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animationProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12 },
  });

  const opacity = interpolate(animationProgress, [0, 1], [0, 1]);
  const translateY = interpolate(animationProgress, [0, 1], [20, 0]);

  return (
    <span
      className={`inline-block ${className}`}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {text}
    </span>
  );
};
