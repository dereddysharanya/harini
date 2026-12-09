import React from 'react';

export default function StoryProgressNav({
  activeSection,
  isEnvelopeOpened,
  isCakeCompleted,
  onJumpTo,
}) {
  const chapters = [
    { id: 'our-memories', label: 'Our Memories', unlocked: true },
    { id: 'memory-journey', label: 'Journey', unlocked: true },
    { id: 'secret-envelope', label: 'Letter', unlocked: true },
    { id: 'birthday-cake', label: 'Wish', unlocked: isEnvelopeOpened },
    { id: 'final-surprise', label: 'Surprise', unlocked: isCakeCompleted },
  ];

  return (
    <nav className="story-nav" aria-label="Birthday storybook chapters">
      <div className="story-nav__pill">
        {chapters.map((chapter) => {
          const isActive = activeSection === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              disabled={!chapter.unlocked}
              onClick={() => onJumpTo(chapter.id)}
              className={`story-nav__dot ${isActive ? 'is-active' : ''} ${
                !chapter.unlocked ? 'is-locked' : ''
              }`}
              title={
                chapter.unlocked
                  ? chapter.label
                  : `${chapter.label} (unlocks as you continue)`
              }
              aria-label={chapter.label}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="story-nav__indicator" />
              <span className="story-nav__tooltip">{chapter.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
