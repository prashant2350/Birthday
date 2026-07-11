import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import styles from './Balloons.module.css';

interface Balloon {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  scale: number;
}

export function Balloons() {
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  useEffect(() => {
    // Generate balloons using the theme's colors
    const colors = ['#D4AF37', '#F7E7CE', '#a3811f', '#ffffff']; // Gold, Champagne, Darker Gold, White
    const newBalloons = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // random percentage across the screen
      delay: Math.random() * 1.5, // staggered launch
      duration: 5 + Math.random() * 4, // 5-9 seconds to float up
      color: colors[Math.floor(Math.random() * colors.length)],
      scale: 0.6 + Math.random() * 0.5,
    }));
    setBalloons(newBalloons);
  }, []);

  return (
    <div className={styles.container}>
      {balloons.map((b) => (
        <motion.div
          key={b.id}
          className={styles.balloonWrapper}
          style={{ left: `${b.left}vw` }}
          initial={{ y: '110vh', scale: b.scale }}
          animate={{ y: '-150vh', scale: b.scale }}
          transition={{ duration: b.duration, delay: b.delay, ease: "easeOut" }}
        >
          <div className={styles.balloon} style={{ backgroundColor: b.color }}>
            <div className={styles.knot} style={{ borderBottomColor: b.color }} />
          </div>
          <div className={styles.string} />
        </motion.div>
      ))}
    </div>
  );
}
