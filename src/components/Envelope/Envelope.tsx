import { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import styles from './Envelope.module.css';

interface EnvelopeProps {
  onOpen: () => void;
  recipientName: string;
}

export function Envelope({ onOpen, recipientName }: EnvelopeProps) {
  const [isOpened, setIsOpened] = useState(false);
  const flapControls = useAnimation();
  const sealControls = useAnimation();

  const handleOpen = async () => {
    if (isOpened) return;
    setIsOpened(true);

    // Animate wax seal breaking/fading
    sealControls.start({ scale: 1.2, opacity: 0, transition: { duration: 0.4 } });

    // Animate flap opening
    await flapControls.start({ rotateX: 180, transition: { duration: 0.8, ease: "easeInOut", delay: 0.2 } });

    // Trigger transition to wish screen
    setTimeout(() => {
      onOpen();
    }, 400);
  };

  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <div className={styles.envelopeWrapper} onClick={handleOpen}>
        <div className={styles.envelope}>
          <div className={styles.back} />

          <motion.div
            className={styles.flap}
            animate={flapControls}
            style={{ transformOrigin: "top center" }}
          />

          <div className={styles.front}>
            <p className={styles.label}>For {recipientName}</p>
          </div>

          <motion.div
            className={styles.waxSeal}
            animate={sealControls}
          >
            <span className={styles.sealInitial}>{recipientName.charAt(0)}</span>
          </motion.div>
        </div>
      </div>

      {!isOpened && (
        <motion.p
          className={styles.instruction}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Tap the seal to open
        </motion.p>
      )}
    </motion.div>
  );
}
