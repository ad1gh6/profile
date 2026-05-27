'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [showMain, setShowMain] = useState(false); // メイン画面の表示開始フラグ
  const [isAnimating, setIsAnimating] = useState(false); // アニメーション中かどうかのフラグ
  const [volume, setVolume] = useState(0.3);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 音量の変更を反映
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // イントロ画面をクリックした時の滑らかなアニメーション処理
  const handleEnterSite = () => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsAnimating(true); // アニメーション（動き）を開始
          setTimeout(() => {
            setShowMain(true);
          }, 800);
        })
        .catch((err) => {
          console.log("再生ブロック:", err);
          setIsAnimating(true);
          setTimeout(() => {
            setShowMain(true);
          }, 800);
        });
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  };

  return (
    <main className="min-h-screen text-white flex flex-col items-center justify-center relative overflow-hidden bg-black font-sans select-none">
      
      {/* 隠しオーディオタグ */}
      <audio ref={audioRef} src="/bgm.m4a" loop />

      {/* ========================================================
          ① イントロ画面
         ======================================================== */}
      {!showMain && (
        <div 
          onClick={handleEnterSite}
          className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-black cursor-pointer overflow-hidden transition-all duration-[800ms] ease-in-out ${
            isAnimating ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {/* 最初の画面の背景画像 */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 z-0 scale-105"
            style={{ backgroundImage: "url('/intro-bg.gif')" }}
          />
          
          {/* 暗さ調整 */}
          <div className="absolute inset-0 bg-black/40 z-0" />

          {/* イントロ画面のロゴ */}
          <h1 
            className="text-7xl font-bold tracking-widest text-black font-serif z-10 select-none"
            style={{ 
              WebkitTextStroke: '1px rgba(255, 255, 255, 0.6)',
              textShadow: '0 0 12px rgba(255, 255, 255, 0.3)'
            }}
          >
            LIXCY.
          </h1>
          
          {/* クリックを促すメッセージ */}
          <p className="text-sm text-zinc-400 font-mono tracking-wider animate-bounce pt-4 z-10">
            Hello, click please.
          </p>
        </div>
      )}

      {/* ========================================================
          ② メイン画面
         ======================================================== */}
      <div className={`w-full min-h-screen flex flex-col items-center justify-center p-8 md:p-24 relative transition-all duration-[1000ms] ease-out ${
        isAnimating ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
      }`}>
        
        {/* 画面右上の音楽コントロールエリア */}
        <div 
          id="music-controls"
          className="absolute top-6 right-6 z-40 flex items-center gap-3 bg-zinc-900/80 border border-zinc-700 p-2 px-3 rounded-full shadow-lg backdrop-blur-sm"
        >
          <button 
            onClick={toggleAudio}
            className="hover:scale-110 transition-transform flex items-center justify-center"
            title="音楽を停止/再生"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-purple-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
            </svg>
          </button>

          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume} 
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
            title="音量調節"
          />
        </div>

        {/* 背景画像（サスケ） */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 z-0 scale-105"
          style={{ backgroundImage: "url('/my-icon.gif')" }}
        />
        
        {/* 背景の暗さグラデーション */}
        <div className="absolute inset-0 bg-black/50 z-0" />

        {/* プロフィールレイアウト */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full z-10 items-start">
          
          {/* 左側：ロゴとタグ */}
          <div className="flex flex-col justify-center space-y-6 md:pt-12">
            <div>
              <p className="text-zinc-400 text-sm tracking-widest uppercase font-mono">HI THERE, I'M</p>
              <h1 
                className="text-7xl font-bold tracking-widest text-black font-serif select-none"
                style={{ 
                  WebkitTextStroke: '1px rgba(255, 255, 255, 0.6)',
                  textShadow: '0 0 12px rgba(255, 255, 255, 0.3)'
                }}
              >
                LIXCY.
              </h1>
            </div>
            
            {/* バッジ（タグ） */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-zinc-800/80 border border-zinc-700 px-3 py-1 rounded-full text-xs font-semibold">16 y/o</span>
              <span className="bg-zinc-800/80 border border-zinc-700 px-3 py-1 rounded-full text-xs font-semibold">Japan</span>
              <span className="bg-zinc-800/80 border border-zinc-700 px-3 py-1 rounded-full text-xs font-semibold">Gamer</span>
              <span className="bg-zinc-800/80 border border-zinc-700 px-3 py-1 rounded-full text-xs font-semibold">Men</span>
            </div>
          </div>

          {/* 右側：プロフィール詳細カード */}
          <div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800/50 p-6 rounded-2xl shadow-xl space-y-6">
            
            <div>
              <p className="text-zinc-400 text-xs">Age (年齢): <span className="text-white text-sm font-semibold">16</span></p>
              <p className="text-zinc-400 text-xs mt-1">From (出身): <span className="text-white text-sm font-semibold">Japan</span></p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-300 border-b border-zinc-800 pb-1 mb-2">Hobby (趣味):</h3>
              <ul className="list-disc list-inside text-zinc-300 text-sm space-y-1 ml-2">
                <li>Game</li>
                <li>Music</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-300 border-b border-zinc-800 pb-1 mb-2">Favorite Game (やってるゲーム):</h3>
              <ul className="list-disc list-inside text-zinc-300 text-sm space-y-1 ml-2">
                <li>Fortnite</li>
                <li>APEX</li>
                <li>Valorant</li>
                <li>Repo</li>
                <li>Minecraft</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-300 border-b border-zinc-800 pb-1 mb-2">Message (一言コメント):</h3>
              <p className="text-zinc-300 text-sm whitespace-pre-line leading-relaxed pl-2 mb-4">
                気軽に関わってください、私はチーターではありません。
              </p>
            </div>

            {/* SNSリンクボタン（Lixcy's Server に変更しました） */}
            <div className="pt-2 border-t border-zinc-800 grid grid-cols-2 gap-2">
              {/* Discord メインサーバーボタン */}
              <a 
                href="https://discord.gg/xvKr9nPNUH" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-center bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors"
              >
                Lixcy's Server
              </a>

              {/* Discord Rivals専用サーバーボタン */}
              <a 
                href="https://discord.gg/P9eTqPf5Zp" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-center bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors border border-purple-500/30"
              >
                Discord Rivals
              </a>

              {/* TikTok 本垢ボタン */}
              <a 
                href="https://www.tiktok.com/@k.t_1ove?_r=1&_t=ZS-96i7JfQKvT6" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-center bg-white hover:bg-zinc-200 text-black font-bold py-2.5 px-3 rounded-xl text-xs transition-all hover:scale-[1.02]"
              >
                TikTok 本垢
              </a>

              {/* TikTok サブ垢ボタン */}
              <a 
                href="https://www.tiktok.com/@ad3gh6?_r=1&_t=ZS-96hvL9ETzQu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-center bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-all hover:scale-[1.02]"
              >
                TikTok サブ
              </a>
            </div>

          </div>
        </div>

      </div>

    </main>
  );
}
