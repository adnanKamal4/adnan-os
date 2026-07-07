'use client';

import React, { useState } from 'react';
import BootScreen from '../components/boot/BootScreen';
import Desktop from '../components/desktop/Desktop';

export default function Home() {
  const [booted, setBooted] = useState(false);

  const handleBootComplete = () => {
    setBooted(true);
  };

  return (
    <main className="flex-1 w-full h-full flex flex-col relative overflow-hidden bg-retro-bg">
      {!booted ? (
        <BootScreen onComplete={handleBootComplete} />
      ) : (
        <Desktop />
      )}
    </main>
  );
}
