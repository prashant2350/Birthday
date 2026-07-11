import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RefreshCcw } from 'lucide-react';
import styles from './TalkingDoraemon.module.css';

interface TalkingDoraemonProps {
  recipientName: string;
}

export function TalkingDoraemon({ recipientName }: TalkingDoraemonProps) {
  const [isTalking, setIsTalking] = useState(false);
  const [hasSpoken, setHasSpoken] = useState(false);

  useEffect(() => {
    // Only speak once automatically when component mounts
    if (hasSpoken) return;

    // Small delay before talking
    const timer = setTimeout(() => {
      speakMessage();
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const speakMessage = () => {
    if (!('speechSynthesis' in window)) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const text = `जन्मदिन मुबारक हो ${recipientName}! मैं तुम्हारे लिए एक स्पेशल पार्टी पॉपर लाया हूँ!`;
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language to Hindi
    utterance.lang = 'hi-IN';
    
    // Try to pick a Hindi voice
    const voices = window.speechSynthesis.getVoices();
    // Prefer Google's voice if available, as it is usually much clearer
    const hindiVoice = voices.find(v => v.lang.includes('hi') && v.name.includes('Google')) 
      || voices.find(v => v.lang.includes('hi') || v.name.toLowerCase().includes('hindi'));
    
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }
    
    // Set pitch back to 1.0. Increasing pitch in browser TTS heavily distorts the audio quality.
    utterance.pitch = 1.0; 
    utterance.rate = 0.95;

    utterance.onstart = () => {
      setIsTalking(true);
    };

    utterance.onend = () => {
      setIsTalking(false);
      setHasSpoken(true);
      triggerConfetti();
    };

    window.speechSynthesis.speak(utterance);
  };

  const triggerConfetti = () => {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#0096d6', '#e50012', '#fce100', '#ffffff'] // Doraemon colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#0096d6', '#e50012', '#fce100', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  // Mouth animation variants
  const mouthVariants = {
    idle: { height: '10px', borderRadius: '50%', width: '40px' },
    talking: { 
      height: ['10px', '28px', '10px'], 
      width: ['40px', '46px', '40px'],
      borderRadius: '50%',
      transition: { repeat: Infinity, duration: 0.25 } 
    }
  };

  return (
    <div className={styles.container}>
      <motion.div 
        className={styles.doraemon}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className={styles.head}>
          <div className={styles.face}>
            <div className={styles.eyes}>
              <div className={styles.eye}><div className={styles.pupil} /></div>
              <div className={styles.eye}><div className={styles.pupil} /></div>
            </div>
            <div className={styles.nose}>
              <div className={styles.noseHighlight} />
            </div>
            <div className={styles.philtrum} />
            <motion.div 
              className={styles.mouth}
              variants={mouthVariants}
              animate={isTalking ? 'talking' : 'idle'}
            />
            {/* Whiskers */}
            <div className={styles.whiskersLeft}>
              <div className={styles.whisker} style={{ transform: 'rotate(15deg)' }} />
              <div className={styles.whisker} />
              <div className={styles.whisker} style={{ transform: 'rotate(-15deg)' }} />
            </div>
            <div className={styles.whiskersRight}>
              <div className={styles.whisker} style={{ transform: 'rotate(-15deg)' }} />
              <div className={styles.whisker} />
              <div className={styles.whisker} style={{ transform: 'rotate(15deg)' }} />
            </div>
          </div>
        </div>
        <div className={styles.collar}>
          <div className={styles.bell}>
            <div className={styles.bellLine1} />
            <div className={styles.bellHole} />
            <div className={styles.bellLine2} />
          </div>
        </div>
      </motion.div>

      {/* Replay Button */}
      {hasSpoken && !isTalking && (
        <motion.button 
          className={styles.replayButton}
          onClick={speakMessage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RefreshCcw size={18} />
          <span>Replay Wish</span>
        </motion.button>
      )}
    </div>
  );
}
