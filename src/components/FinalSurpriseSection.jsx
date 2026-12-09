import React from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

const CELEBRATION_HEARTS = [
  { id: 'fh1', left: '10%', delay: 0, duration: 7 },
  { id: 'fh2', left: '22%', delay: 1.2, duration: 8.5 },
  { id: 'fh3', left: '38%', delay: 0.6, duration: 6.8 },
  { id: 'fh4', left: '54%', delay: 1.8, duration: 7.8 },
  { id: 'fh5', left: '70%', delay: 0.4, duration: 8.2 },
  { id: 'fh6', left: '86%', delay: 1.4, duration: 7.4 },
];

export default function FinalSurpriseSection({
  finalSurprise,
  isRevealed,
  onReplay,
}) {
  if (!isRevealed) {
    return null;
  }

  return (
    <motion.section
      id="final-surprise"
      className="section final-section"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="final-bg-hearts" aria-hidden="true">
        {CELEBRATION_HEARTS.map((item) => (
          <span
            key={item.id}
            className="final-float-heart"
            style={{
              left: item.left,
              animationDelay: `${item.delay}s`,
              animationDuration: `${item.duration}s`,
            }}
          >
            <Heart size={18} fill="currentColor" />
          </span>
        ))}
      </div>

      <div className="container final-container">
        <motion.div
          className="final-card"
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-pill">
            <Sparkles size={14} aria-hidden="true" />
            <span>{finalSurprise.sectionLabel || 'The Last Surprise'}</span>
            <Heart size={13} fill="currentColor" aria-hidden="true" />
          </span>

          <h2 className="final-heading">{finalSurprise.heading}</h2>

          <div className="final-message-body">
            {finalSurprise.paragraphs.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.14, duration: 0.6 }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.p
            className="final-closing-banner"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            {finalSurprise.closingBanner}
          </motion.p>

          <div className="final-divider" aria-hidden="true">
            <span />
            <Heart size={16} fill="currentColor" />
            <span />
          </div>

          <p className="final-footer-note">{finalSurprise.footerNote}</p>

          <motion.button
            type="button"
            className="replay-btn"
            onClick={onReplay}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <RotateCcw size={17} aria-hidden="true" />
            <span>Replay Surprise</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
