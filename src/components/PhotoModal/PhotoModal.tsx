import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import styles from './PhotoModal.module.css';

interface PhotoModalProps {
  photo: { url: string; alt: string; message?: string } | null;
  onClose: () => void;
}

export function PhotoModal({ photo, onClose }: PhotoModalProps) {
  return (
    <AnimatePresence>
      {photo && (
        <motion.div 
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className={styles.modalContent}
            initial={{ scale: 0.8, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 50, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the image
          >
            <div className={styles.imageWrapper}>
              <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
                <X size={28} />
              </button>
              
              {/* Decorative party/flower corners */}
              <div className={`${styles.decoration} ${styles.topLeft}`} />
              <div className={`${styles.decoration} ${styles.topRight}`} />
              <div className={`${styles.decoration} ${styles.bottomLeft}`} />
              <div className={`${styles.decoration} ${styles.bottomRight}`} />
              
              <img src={photo.url} alt={photo.alt} className={styles.photo} />
            </div>

            {photo.message && (
              <motion.div 
                className={styles.messageBox}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className={styles.messageText}>{photo.message}</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
