import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import styles from './WishScreen.module.css';
import { Balloons } from '../Balloons/Balloons';
import { PhotoModal } from '../PhotoModal/PhotoModal';

interface Photo {
  url: string;
  alt: string;
  message?: string;
}

interface WishScreenProps {
  config: {
    recipientName: string;
    recipientAge: number;
    greeting: string;
    messageParagraphs: string[];
    senderName: string;
    photos?: Photo[];
  };
  onContinue: () => void;
}

export function WishScreen({ config, onContinue }: WishScreenProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  // Staggered animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.6,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" }
    },
  };

  const photoVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (custom) => ({
      opacity: 0.65, // Slightly transparent to keep focus on the main message
      scale: 1,
      y: [0, -15, 0], // Floating effect
      transition: { 
        opacity: { duration: 1.5, delay: 1 + custom * 0.4 },
        scale: { duration: 1.5, delay: 1 + custom * 0.4 },
        y: { duration: 6 + custom * 2, repeat: Infinity, ease: "easeInOut" }
      }
    }),
  };

  // Pre-calculate positions to give a scattered polaroid look
  const getPhotoPosition = (index: number) => {
    const positions = [
      { top: '8%', left: '5%', rotate: -12 },
      { bottom: '10%', right: '6%', rotate: 14 },
      { top: '15%', right: '8%', rotate: 8 },
      { bottom: '15%', left: '10%', rotate: -15 },
      { top: '45%', left: '3%', rotate: -6 },
      { top: '55%', right: '4%', rotate: 10 },
    ];
    return positions[index % positions.length];
  };

  return (
    <div className={styles.container}>
      <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />

      {/* Celebration Balloons */}
      <Balloons />

      {/* Floating Photos */}
      <div className={styles.photoGallery}>
        {config.photos && config.photos.map((photo, index) => {
          const pos = getPhotoPosition(index);
          return (
            <motion.div
              key={index}
              className={`${styles.photoContainer} ${styles.interactivePhoto}`}
              custom={index}
              variants={photoVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.05, opacity: 1, zIndex: 20 }}
              onClick={() => setSelectedPhoto(photo)}
              style={{
                top: pos.top,
                left: pos.left,
                bottom: pos.bottom,
                right: pos.right,
                rotate: pos.rotate,
              }}
            >
              <img src={photo.url} alt={photo.alt} className={styles.photo} />
            </motion.div>
          );
        })}
      </div>

      <motion.div 
        className={`${styles.card} glass-panel`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className={styles.header} variants={itemVariants}>
          <h2 className={styles.greeting}>{config.greeting},</h2>
          <h1 className={styles.name}>{config.recipientName}</h1>
          <div className={styles.ageBadge}>
            <span>{config.recipientAge}</span>
          </div>
        </motion.div>

        <motion.div className={styles.divider} variants={itemVariants} />

        <div className={styles.messageContainer}>
          {config.messageParagraphs.map((paragraph, index) => (
            <motion.p key={index} className={styles.message} variants={itemVariants}>
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div className={styles.footer} variants={itemVariants}>
          <p className={styles.signOff}>With warmest wishes,</p>
          <p className={styles.sender}>{config.senderName}</p>
          
          {config.photos && config.photos.length > 0 && (
            <motion.p 
              className={styles.clickHint}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              (Tap the floating photos for a special memory)
            </motion.p>
          )}

          <motion.button 
            className={styles.continueButton}
            onClick={onContinue}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Unlock Special Gift
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
