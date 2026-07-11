import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';
import { TalkingDoraemon } from '../TalkingDoraemon/TalkingDoraemon';
import styles from './SpecialReveal.module.css';

interface SpecialRevealProps {
  config: {
    recipientName: string;
    specialMessage?: string;
  };
}

export function SpecialReveal({ config }: SpecialRevealProps) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
  };

  return (
    <div className={styles.container}>
      {!isOpened ? (
        <motion.div 
          className={styles.triggerContainer}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <motion.div 
            className={styles.giftIconWrapper} 
            onClick={handleOpen}
            whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(212, 175, 55, 0.6)" }}
            animate={{ y: [0, -15, 0] }}
            transition={{ y: { repeat: Infinity, duration: 3, ease: "easeInOut" } }}
          >
            <Gift size={64} color="var(--color-bg-primary)" />
          </motion.div>
          <motion.p 
            className={styles.instruction}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Tap to open your special gift
          </motion.p>
        </motion.div>
      ) : (
        <motion.div 
          className={`${styles.contentCard} glass-panel`}
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <h2 className={styles.title}>A Special Surprise For You!</h2>
          
          <TalkingDoraemon recipientName={config.recipientName} />

          <p className={styles.message}>
            {config.specialMessage || "You bring so much light into our lives. Here is a special memory we cherish forever."}
          </p>
        </motion.div>
      )}
    </div>
  );
}
