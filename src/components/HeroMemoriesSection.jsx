import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function HeroMemoriesSection({ hero, onScrollNext, onSelectPhoto }) {
  const photos = hero?.photos || [];

  return (
    <section id="our-memories" className="section hero-section">
      <div className="hero-glow hero-glow--pink" aria-hidden="true" />
      <div className="hero-glow hero-glow--lavender" aria-hidden="true" />

      <div className="container hero-container">
        <motion.div
          className="hero-header"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-pill">
            <Sparkles size={14} aria-hidden="true" />
            <span>A Birthday Storybook</span>
            <Heart size={13} fill="currentColor" aria-hidden="true" />
          </span>

          <h1 className="hero-title">{hero.title}</h1>
          <p className="hero-subtitle">{hero.subtitle}</p>
        </motion.div>

        <div className="hero-gallery" aria-label="Our favorite memories together">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id || index}
              type="button"
              className={`hero-photo-card hero-photo-card--${photo.frameStyle || 'rounded'} hero-slot-${
                index + 1
              }`}
              initial={{ opacity: 0, y: 32, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.2 + index * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectPhoto(photo)}
            >
              <span className="washi-tape" aria-hidden="true" />
              <div className="hero-photo-frame">
                <img src={photo.url} alt={photo.alt || photo.caption} loading="eager" />
              </div>
              {photo.caption && (
                <span className="hero-photo-caption">{photo.caption}</span>
              )}
            </motion.button>
          ))}
        </div>

        <motion.button
          type="button"
          className="scroll-prompt-btn"
          onClick={onScrollNext}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <span>{hero.scrollPrompt}</span>
        </motion.button>
      </div>
    </section>
  );
}
