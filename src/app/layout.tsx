'use client';

import { useState, useRef, useEffect, createContext, useContext } from 'react';
import { DotGothic16 } from "next/font/google";
import "./globals.css";

const dotGothic = DotGothic16({
  weight: "400",
  subsets: ["latin"],
});

const AppContext = createContext<{
  volume: number;
  setVolume: (v: number) => void;
  isMuted: boolean;
  setIsMuted: (m: boolean) => void;
  showMain: boolean;
  setShowMain: (s: boolean) => void;
  isAnimating: boolean;
  setIsAnimating: (a: boolean) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
} | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [volume, setVolume] = useState(0.3);
  const [isMuted, setIsMuted] = useState(false);
  const [showMain, setShowMain] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current && audioRef.current.readyState >= 2) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  return (
    <html lang="ja">
      <body className="antialiased bg-black text-white">
        <AppContext.Provider value={{ volume, setVolume, isMuted, setIsMuted, showMain, setShowMain, isAnimating, setIsAnimating, audioRef }}>
          <audio ref={audioRef} src="/bgm.m4a" loop />
          {children}
        </AppContext.Provider>
      </body>
    </html>
  );
}
