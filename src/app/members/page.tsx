'use client';

import { useApp } from '../layout';
import { useRouter } from 'next/navigation'; // 💡 ページ移動用のルーターを追加
import { useEffect, useState } from 'react';

const MEMBERS_DATA = [
  { id: 1, name: "ひかる", role: "Server Owner", roleColor: "border-purple-500 text-purple-400 bg-purple-950/30", avatar: "url('/hikaru.jpg')", comment: "このサーバーのオーナーです！主にValorantをやっています。気軽に絡んでね！", tiktokUrl: "https://www.tiktok.com/@orehatensa1?_r=1&_t=ZS-96iMxyVbalN" },
  { id: 2, name: "Only", role: "moderator", roleColor: "border-cyan-500 text-cyan-400 bg-cyan-950/30", avatar: "url('/only.jpeg')", comment: "サーバーの管理者です！ヴァロラントをメインに、いろいろなゲームを遊んでます。", tiktokUrl: "https://www.tiktok.com/@adhd3337?_r=1&_t=ZS-96iN28twcO9" },
  { id: 3, name: "くろちゃん", role: "moderator", roleColor: "border-cyan-500 text-cyan-400 bg-cyan-950/30", avatar: "url('/kuro.jpeg')", comment: "チーターです！更生したので許してください！", tiktokUrl: "https://www.tiktok.com/@k.t_1ove?_r=1&_t=ZS-96iN4cVn0WP" },
  { id: 4, name: "中野", role: "Member", roleColor: "border-zinc-700 text-zinc-400 bg-zinc-800/30", avatar: "url('/nakano.jpeg')", comment: "元気もりもり！音量30推奨。", tiktokUrl: "https://www.tiktok.com/@2fwxy?_r=1&_t=ZS-96iN4Sr8A3V" },
  { id: 5, name: "ゆめ", role: "Member", roleColor: "border-zinc-700 text-zinc-400 bg-zinc-800/30", avatar: "url('/yume.jpg')", comment: "控えめな女の子です！話しかけてください", tiktokUrl: "https://www.tiktok.com/@_yume15?_r=1&_t=ZS-96iN53GKBbV" },
];

export default function Members() {
  const { volume, setVolume, isMuted, setIsMuted } = useApp();
  const router = useRouter(); // 💡 ページ移動用のルーター
  const [mounted, setMounted] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false); // 💡 戻るときのアニメーション管理フラグ

  // 画面が開いた瞬間にアニメーションをONにする
  useEffect(() => {
    setMounted(true);
  }, []);

  // 💡 ホームに戻るボタンが押されたときにおしゃれに退場する関数
  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLeaving(true); // 先に退場アニメーションを開始
    setTimeout(() => {
      router.push('/'); // アニメーション（0.3秒）が終わった瞬間にホームに移動
    }, 300);
  };

  return (
    // 💡 `isLeaving` が ON になったら、画面をフワッと消しながら少し小さくする（フェードアウトモーション）
    <main className={`min-h-screen text-white flex flex-col items-center justify-start p-8 md:p-24 relative overflow-hidden bg-black select-none transition-all duration-[400ms] ease-in-out ${mounted && !isLeaving ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'}`}>
      
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15 z-0 scale-105" style={{ backgroundImage: "url('/my-icon.gif')" }} />
      <div className="absolute inset-0 bg-black/70 z-0" />

      {/* 画面上部のヘッダーエリア */}
      <div className="w-full max-w-5xl z-10 flex justify-between items-center border-b border-zinc-800 pb-6 mb-12 pt-6 md:pt-12 relative">
        <div>
          {/* 💡 onClickイベントに上の handleBack 関数を仕込みました */}
          <button 
            onClick={handleBack} 
            className="text-xs text-zinc-400 hover:text-purple-400 transition-colors flex items-center gap-1 font-mono tracking-widest bg-transparent border-none cursor-pointer"
          >
            ← BACK TO HOME
          </button>
          <h1 
            className="text-3xl sm:text-4xl font-bold tracking-widest text-white mt-4"
            style={{ textShadow: '0 0 10px rgba(236, 72, 153, 0.3), 2px 2px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000' }}
          >
            SERVER MEMBERS
          </h1>
        </div>

        {/* 右上の音量コントロール */}
        <div id="music-controls" className="flex items-center gap-3 bg-zinc-900/80 border border-zinc-700 p-2 px-3 rounded-full shadow-lg backdrop-blur-sm h-[38px] mt-8 sm:mt-0">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="hover:scale-110 transition-transform flex items-center justify-center"
            title={isMuted ? "ミュート解除" : "ミュート"}
          >
            {isMuted ? (
              <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-zinc-500"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75 19.5 12m0 0 2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6 4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.506-1.938-1.354A9.01 9.01 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" /></svg>
            ) : (
              <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-purple-400"><path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.72 7.42h3.42l3.47-3.47v16.1l-3.47-3.47H6.72A1.47 1.47 0 0 1 5.25 15.15V8.89A1.47 1.47 0 0 1 6.72 7.42Z" /></svg>
            )}
          </button>

          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
            title="音量調節"
          />
        </div>
      </div>

      {/* メンバー紹介グリッドカードレイアウト */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl w-full z-10 items-start">
        {MEMBERS_DATA.map((member) => (
          <div 
            key={member.id}
            className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800/50 p-6 rounded-2xl shadow-xl space-y-4 hover:border-purple-500/50 transition-all group duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-cover bg-center border border-zinc-700 group-hover:scale-105 transition-transform duration-300" style={{ backgroundImage: member.avatar }} />
              <div>
                <h3 className="text-base font-bold text-white tracking-wider">{member.name}</h3>
                <span className={`inline-block border text-[9px] px-2 py-0.5 rounded-full font-mono font-semibold mt-1.5 ${member.roleColor}`}>
                  {member.role}
                </span>
              </div>
            </div>
            <div className="pt-2 border-t border-zinc-800/50 min-h-[60px]">
              <p className="text-zinc-300 text-xs leading-relaxed">{member.comment}</p>
            </div>
            <div className="pt-2">
              <a href={member.tiktokUrl} target="_blank" rel="noopener noreferrer" className="block text-center bg-white hover:bg-zinc-200 text-black font-bold py-2 rounded-xl text-xs transition-all duration-300 hover:scale-[1.02]">
                TikTok を見に行く
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
