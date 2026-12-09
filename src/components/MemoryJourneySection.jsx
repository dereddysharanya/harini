import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart } from 'lucide-react';

export default function MemoryJourneySection({ journey, onSelectPhoto }) {
  const memories = journey?.memories || [];

  return (
    <section id="memory-journey" className="section journey-section">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-pill">
            <Camera size={14} aria-hidden="true" />
            <span>{journey.sectionLabel || 'Our Memory Journey'}</span>
          </span>
          <h2 className="section-title">{journey.sectionTitle}</h2>
          <p className="section-subtitle">{journey.sectionSubtitle}</p>
        </motion.div>

        <div className="journey-timeline">
          <div className="journey-ribbon" aria-hidden="true" />

          {memories.map((memory, index) => {
            const isEven = index % 2 === 1;
            const layout = memory.layoutStyle || 'polaroid';

            return (
              <motion.article
                key={memory.id || index}
                className={`journey-item ${isEven ? 'is-right' : 'is-left'}`}
                initial={{ opacity: 0, y: 48, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="journey-node" aria-hidden="true">
                  <Heart size={13} fill="currentColor" />
                </div>

                <button
                  type="button"
                  className={`memory-card memory-card--${layout}`}
                  style={{ '--card-tilt': `${memory.tilt ?? (isEven ? 2 : -2)}deg` }}
                  onClick={() => onSelectPhoto(memory)}
                  aria-label={`View memory: ${memory.title}`}
                >
                  {layout === 'scrapbook' && (
                    <>
                      <span className="tape-strip tape-strip--tl" aria-hidden="true" />
                      <span className="tape-strip tape-strip--br" aria-hidden="true" />
                    </>
                  )}

                  {layout === 'postcard' && (
                    <span className="postcard-stamp" aria-hidden="true">
                      LOVE MAIL ♥
                    </span>
                  )}

                  {layout === 'film' && (
                    <div className="film-sprockets" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                  )}

                  <div className="memory-card__image-wrap">
                    <img
                      src={memory.url}
                      alt={memory.alt || memory.title}
                      loading="lazy"
                    />
                  </div>

                  <div className="memory-card__body">
                    <div className="memory-card__meta">
                      <span className="memory-chapter-tag">{memory.dateLabel}</span>
                    </div>
                    <h3 className="memory-card__title">{memory.title}</h3>
                    <p className="memory-card__caption">{memory.caption}</p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
