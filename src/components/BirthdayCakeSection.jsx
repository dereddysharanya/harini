import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cake, Sparkles } from 'lucide-react';
import { recordCandleWish } from '../services/api';

const CONFETTI_COLORS = ['#F48FB1', '#F8BBD0', '#CE93D8', '#FFF3B0', '#E05A7A', '#FFFFFF'];

export default function BirthdayCakeSection({
  cake,
  isUnlocked,
  onCakeExtinguished,
  replayVersion,
}) {
  const [candlePhase, setCandlePhase] = useState('unlit'); // 'unlit' | 'lit' | 'extinguished'
  const litTimeoutRef = useRef(null);
  const revealTimeoutRef = useRef(null);

  const clearTimers = () => {
    if (litTimeoutRef.current) {
      clearTimeout(litTimeoutRef.current);
      litTimeoutRef.current = null;
    }
    if (revealTimeoutRef.current) {
      clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = null;
    }
  };

  // Reset candle back to unlit when user clicks Replay Surprise
  useEffect(() => {
    clearTimers();
    setCandlePhase('unlit');
  }, [replayVersion]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const triggerCelebrationConfetti = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    confetti({
      particleCount: 65,
      spread: 72,
      origin: { y: 0.62 },
      colors: CONFETTI_COLORS,
      ticks: 220,
      scalar: 0.95,
    });

    setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.68 },
        colors: CONFETTI_COLORS,
      });
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.68 },
        colors: CONFETTI_COLORS,
      });
    }, 240);
  };

  const handleLightCandle = () => {
    if (candlePhase !== 'unlit') return;

    setCandlePhase('lit');

    // Non-blocking log to MongoDB
    const isTouch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    recordCandleWish(isTouch ? 'touch' : 'desktop');

    // Keep the candle lit for ~3 seconds, then automatically extinguish with smoke + confetti
    litTimeoutRef.current = setTimeout(() => {
      setCandlePhase('extinguished');
      triggerCelebrationConfetti();

      revealTimeoutRef.current = setTimeout(() => {
        onCakeExtinguished();
      }, 1150);
    }, 3000);
  };

  if (!isUnlocked) {
    return null;
  }

  const statusText =
    candlePhase === 'unlit'
      ? cake.tapHint
      : candlePhase === 'lit'
        ? cake.litText
        : cake.extinguishedText;

  return (
    <motion.section
      id="birthday-cake"
      className="section cake-section"
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container cake-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <span className="chapter-pill">
            <Cake size={14} aria-hidden="true" />
            <span>{cake.sectionLabel || 'Make a Wish'}</span>
          </span>
          <h2 className="section-title cake-wish-title">{cake.wishText}</h2>
          <p className="section-subtitle cake-status-text" aria-live="polite">
            {statusText}
          </p>
        </motion.div>

        <motion.div
          className={`cake-stage ${candlePhase === 'lit' ? 'is-lit' : ''}`}
          initial={{ opacity: 0, scale: 0.92, y: 28 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Ambient candle glow */}
          <AnimatePresence>
            {candlePhase === 'lit' && (
              <motion.div
                className="cake-warm-glow"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>

          {/* Celebratory sparkles around cake after wish */}
          <AnimatePresence>
            {candlePhase === 'extinguished' && (
              <motion.div
                className="cake-sparkles-burst"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                aria-hidden="true"
              >
                <Sparkles className="burst-icon burst-icon--1" size={22} />
                <Sparkles className="burst-icon burst-icon--2" size={18} />
                <Sparkles className="burst-icon burst-icon--3" size={20} />
                <Sparkles className="burst-icon burst-icon--4" size={16} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Candle */}
          <div className="candle-anchor">
            <button
              type="button"
              className={`candle-touch-target candle-phase--${candlePhase}`}
              onClick={handleLightCandle}
              disabled={candlePhase !== 'unlit'}
              aria-label={
                candlePhase === 'unlit'
                  ? 'Tap to light the birthday candle'
                  : candlePhase === 'lit'
                    ? 'Birthday candle is lit'
                    : 'Birthday candle extinguished after your wish'
              }
            >
              {candlePhase === 'unlit' && (
                <span className="candle-tap-pulse" aria-hidden="true" />
              )}

              {/* Realistic multi-layer flickering flame */}
              <AnimatePresence>
                {candlePhase === 'lit' && (
                  <motion.span
                    className="candle-flame-wrap"
                    initial={{ opacity: 0, scale: 0.4, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.2, y: -4 }}
                    transition={{ duration: 0.3 }}
                    aria-hidden="true"
                  >
                    <span className="flame-halo" />
                    <span className="flame-outer" />
                    <span className="flame-inner" />
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Curling smoke wisps after candle extinguishes */}
              <AnimatePresence>
                {candlePhase === 'extinguished' && (
                  <motion.span
                    className="candle-smoke-wrap"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    aria-hidden="true"
                  >
                    <span className="smoke-puff smoke-puff--1" />
                    <span className="smoke-puff smoke-puff--2" />
                    <span className="smoke-puff smoke-puff--3" />
                  </motion.span>
                )}
              </AnimatePresence>

              <span className="candle-wick" aria-hidden="true" />
              <span className="candle-body" aria-hidden="true">
                <span className="candle-stripe" />
              </span>
            </button>
          </div>

          {/* Handcrafted Two-Tier Pastel Birthday Cake */}
          <div className="birthday-cake" aria-hidden="true">
            <div className="cake-top-berries">
              <span className="berry berry--1" />
              <span className="berry berry--2" />
              <span className="berry berry--3" />
              <span className="berry berry--4" />
            </div>

            <div className="cake-tier cake-tier--top">
              <div className="cake-icing-top" />
              <div className="cake-drips cake-drips--top">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="cake-sprinkles">
                <span className="sprinkle s1" />
                <span className="sprinkle s2" />
                <span className="sprinkle s3" />
                <span className="sprinkle s4" />
                <span className="sprinkle s5" />
              </div>
            </div>

            <div className="cake-tier cake-tier--bottom">
              <div className="cake-icing-middle" />
              <div className="cake-drips cake-drips--bottom">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="cake-pearls">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="cake-stand">
              <div className="cake-plate" />
              <div className="cake-pedestal" />
              <div className="cake-base" />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
