import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Heart, ArrowDown } from 'lucide-react';

export default function SecretEnvelopeSection({
  letter,
  isOpened,
  onOpen,
  onScrollToCake,
}) {
  return (
    <section id="secret-envelope" className="section envelope-section">
      <div className="container envelope-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <span className="chapter-pill">
            <Mail size={14} aria-hidden="true" />
            <span>{letter.sectionLabel || 'The Secret Envelope'}</span>
          </span>
          <h2 className="section-title">{letter.promptText}</h2>
          {!isOpened && (
            <p className="section-subtitle">{letter.tapHint}</p>
          )}
        </motion.div>

        <motion.div
          className="envelope-stage"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className={`envelope-wrapper ${isOpened ? 'is-opened' : ''}`}
            onClick={() => {
              if (!isOpened) onOpen();
            }}
            aria-expanded={isOpened}
            aria-label={
              isOpened
                ? 'Birthday letter opened'
                : 'Tap to open your secret birthday envelope'
            }
          >
            <div className="envelope-back" />

            <div className="envelope-letter-peek" aria-hidden="true">
              <span className="peek-line peek-line--title" />
              <span className="peek-line" />
              <span className="peek-line peek-line--short" />
            </div>

            <div className="envelope-pocket-left" aria-hidden="true" />
            <div className="envelope-pocket-right" aria-hidden="true" />
            <div className="envelope-pocket-bottom" aria-hidden="true" />

            <div className="envelope-flap" aria-hidden="true" />

            <div className="envelope-wax-seal" aria-hidden="true">
              <Heart size={20} fill="currentColor" />
            </div>
          </button>
        </motion.div>

        <AnimatePresence>
          {isOpened && (
            <motion.div
              className="letter-paper-wrapper"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{
                duration: 0.85,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <article className="letter-paper" aria-label="Birthday letter to Harini">
                <div className="letter-paper__header">
                  <span className="letter-floral" aria-hidden="true">
                    ✿ ❦ ✿
                  </span>
                </div>

                <div className="letter-paper__content">
                  <p className="letter-greeting">{letter.greeting}</p>
                  {letter.paragraphs.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      className="letter-paragraph"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.55 + idx * 0.08, duration: 0.5 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}

                  <div className="letter-signature-block">
                    <p>{letter.closing}</p>
                    <p className="letter-signature">{letter.signature}</p>
                  </div>
                </div>
              </article>

              <motion.button
                type="button"
                className="continue-cake-btn"
                onClick={onScrollToCake}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05, duration: 0.5 }}
              >
                <span>Continue to your birthday wish</span>
                <ArrowDown size={16} aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
