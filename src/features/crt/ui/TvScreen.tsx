import type { CSSProperties, ReactNode } from 'react';
import noise from '../assets/noise.png';
import styles from './TvScreen.module.css';

type TvScreenProps = {
  children: ReactNode;
  className?: string;
};

/** Old-TV screen: green glow, scanlines, a rolling distortion bar and moving static. */
export function TvScreen({ children, className }: TvScreenProps) {
  const noiseVar = { '--crt-noise': `url(${noise})` } as CSSProperties;

  return (
    <div className={[styles.tv, className].filter(Boolean).join(' ')} style={noiseVar}>
      <div className={styles.screen} aria-hidden="true" data-testid="crt-layers">
        <div className={styles.distortion}>
          <div className={styles.bar} />
        </div>
        <div className={styles.stripes} />
        <div className={styles.noise} />
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
