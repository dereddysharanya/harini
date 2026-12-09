import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { fetchBirthdayContent } from './services/api';
import { fallbackBirthdayContent } from './data/fallbackContent';
import FloatingAtmosphere from './components/FloatingAtmosphere';
import StoryProgressNav from './components/StoryProgressNav';
import HeroMemoriesSection from './components/HeroMemoriesSection';
import MemoryJourneySection from './components/MemoryJourneySection';
import SecretEnvelopeSection from './components/SecretEnvelopeSection';
import BirthdayCakeSection from './components/BirthdayCakeSection';
import FinalSurpriseSection from './components/FinalSurpriseSection';
import PhotoLightbox from './components/PhotoLightbox';

export default function App() {
  const [content, setContent] = useState(fallbackBirthdayContent);
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [isCakeCompleted, setIsCakeCompleted] = useState(false);
  const [activeSection, setActiveSection] = useState('our-memories');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [replayVersion, setReplayVersion] = useState(0);

  // Load editable birthday content from MongoDB via Express API
  useEffect(() => {
    const controller = new AbortController();

    async function loadStory() {
      try {
        const remoteContent = await fetchBirthdayContent(controller.signal);
        setContent(remoteContent);
      } catch (error) {
        if (error.name !== 'AbortError') {
          // Graceful fallback keeps the storybook seamless even if API is offline
          setContent(fallbackBirthdayContent);
        }
      }
    }

    loadStory();
    return () => controller.abort();
  }, []);

  // Track active section in viewport for the subtle storybook chapter indicator
  useEffect(() => {
    const sectionIds = [
      'our-memories',
      'memory-journey',
      'secret-envelope',
      'birthday-cake',
      'final-surprise',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.4, 0.65],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isEnvelopeOpened, isCakeCompleted]);

  const scrollToSection = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    setIsEnvelopeOpened(true);
  }, []);

  const handleCakeExtinguished = useCallback(() => {
    setIsCakeCompleted(true);
    setTimeout(() => {
      const finalEl = document.getElementById('final-surprise');
      if (finalEl) {
        finalEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
  }, []);

  const handleReplay = useCallback(() => {
    setIsCakeCompleted(false);
    setIsEnvelopeOpened(false);
    setReplayVersion((prev) => prev + 1);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="storybook-app">
        <FloatingAtmosphere />

        <StoryProgressNav
          activeSection={activeSection}
          isEnvelopeOpened={isEnvelopeOpened}
          isCakeCompleted={isCakeCompleted}
          onJumpTo={scrollToSection}
        />

        <main>
          <HeroMemoriesSection
            hero={content.hero}
            onScrollNext={() => scrollToSection('memory-journey')}
            onSelectPhoto={setSelectedPhoto}
          />

          <MemoryJourneySection
            journey={content.journey}
            onSelectPhoto={setSelectedPhoto}
          />

          <SecretEnvelopeSection
            letter={content.letter}
            isOpened={isEnvelopeOpened}
            onOpen={handleOpenEnvelope}
            onScrollToCake={() => scrollToSection('birthday-cake')}
          />

          <BirthdayCakeSection
            cake={content.cake}
            isUnlocked={isEnvelopeOpened}
            onCakeExtinguished={handleCakeExtinguished}
            replayVersion={replayVersion}
          />

          <FinalSurpriseSection
            finalSurprise={content.finalSurprise}
            isRevealed={isCakeCompleted}
            onReplay={handleReplay}
          />
        </main>

        <PhotoLightbox
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      </div>
    </MotionConfig>
  );
}
