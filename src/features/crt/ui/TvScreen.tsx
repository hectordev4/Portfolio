import { useState, type CSSProperties, type ReactNode } from 'react';
import noise from '../assets/noise.png';
import { shouldPowerOn } from './powerOn';
import styles from './TvScreen.module.css';

type TvScreenProps = {
  children: ReactNode;
  className?: string;
  /** Play the switch-on animation every time the screen appears. */
  powerOn?: boolean;
};

/** Old-TV screen: green glow, scanlines, a rolling distortion bar and moving static. */
export function TvScreen({ children, className, powerOn = false }: TvScreenProps) {
  const noiseVar = { '--crt-noise': `url(${noise})` } as CSSProperties;
  const [switchingOn] = useState(() => powerOn && shouldPowerOn());

  return (
    <div className={[styles.tv, className].filter(Boolean).join(' ')} style={noiseVar}>
      <div className={switchingOn ? `${styles.tube} ${styles.powerOn}` : styles.tube} data-testid="crt-tube">
        <div className={styles.screen} aria-hidden="true" data-testid="crt-layers">
          <div className={styles.distortion}>
            <div className={styles.bar} />
          </div>
          <div className={styles.stripes} />
          <div className={styles.noise} />
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
