import React, { useState, useEffect } from 'react';
import weddingData from './data/weddingData';
import WelcomeScreen from './components/welcome/WelcomeScreen';
import MainInvitation from './components/invitation/MainInvitation';
import DesignSystemPreview from './components/preview/DesignSystemPreview';

const SESSION_OPENED_KEY = 'royal_invitation_opened';

export function App() {
  const [viewMode, setViewMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('preview') === 'design') return 'design';
    }
    return 'invitation';
  });

  // Opening sequence plays once per browser session unless explicitly replayed
  const [hasOpenedCover, setHasOpenedCover] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(SESSION_OPENED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Pre-mount MainInvitation underneath during the card reveal so cover dissolves straight into Hero
  const [isInvitationMounted, setIsInvitationMounted] = useState(hasOpenedCover);

  useEffect(() => {
    document.title = weddingData.meta.title;
  }, []);

  const handleMidReveal = () => {
    setIsInvitationMounted(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCoverComplete = () => {
    try {
      window.sessionStorage.setItem(SESSION_OPENED_KEY, 'true');
    } catch {
      // Ignore storage access errors in restricted environments
    }
    setIsInvitationMounted(true);
    setHasOpenedCover(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayIntro = () => {
    try {
      window.sessionStorage.removeItem(SESSION_OPENED_KEY);
    } catch {
      // Ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHasOpenedCover(false);
    setIsInvitationMounted(false);
  };

  if (viewMode === 'design') {
    return (
      <DesignSystemPreview
        onReturnToInvite={() => setViewMode('invitation')}
      />
    );
  }

  return (
    <>
      {!hasOpenedCover && (
        <WelcomeScreen
          onMidReveal={handleMidReveal}
          onComplete={handleCoverComplete}
        />
      )}

      {(isInvitationMounted || hasOpenedCover) && (
        <MainInvitation
          onReplayIntro={handleReplayIntro}
          onOpenDesignPreview={() => setViewMode('design')}
        />
      )}
    </>
  );
}

export default App;
