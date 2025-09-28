'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// Dynamically import MermaidChart component to avoid SSR issues
const MermaidChart = dynamic(() => import('../components/MermaidChart'), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-full text-green-400">Loading system architecture...</div>
});

export default function Home() {
  const t = useTranslations();

  return (
    <div className="grid grid-cols-12 h-screen bg-black text-green-400 font-mono">
      {/* Header */}
      <div className="col-span-12 p-2 border-b border-gray-700 flex justify-between items-center bg-gray-900">
        <h1 className="text-xl font-bold">{t('title')}</h1>
        <div className="flex space-x-2">
          <Link locale="en" href="/" className="px-2 py-1 border hover:bg-green-400 hover:text-black">EN</Link>
          <Link locale="zh" href="/" className="px-2 py-1 border hover:bg-green-400 hover:text-black">中文</Link>
          <Link locale="ja" href="/" className="px-2 py-1 border hover:bg-green-400 hover:text-black">日本語</Link>
          <Link locale="ko" href="/" className="px-2 py-1 border hover:bg-green-400 hover:text-black">한국어</Link>
        </div>
      </div>

      {/* Left Panel */}
      <div className="col-span-2 p-4 border-r border-gray-700 space-y-4">
        <div>
          <h3 className="text-lg font-bold mb-2">Wallet Connect</h3>
          <p>Phantom / MetaMask</p>
          <button className="mt-2 px-4 py-2 bg-green-400 text-black rounded">Connect</button>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Token Holdings</h3>
          <p>$DLGH: 0.00</p>
          <p>$UPT: 0.00</p>
        </div>
      </div>

      {/* Center Panel */}
      <div className="col-span-8 p-4">
        <MermaidChart />
      </div>

      {/* Right Panel */}
      <div className="col-span-2 p-4 border-l border-gray-700 space-y-4">
        <div>
          <h3 className="text-lg font-bold mb-2">Hardware Capacity</h3>
          <p>CPU: Evaluate</p>
          <p>GPU: Evaluate</p>
          <button className="mt-2 px-4 py-2 bg-green-400 text-black rounded">Run CLI Tool</button>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Quick Actions</h3>
          <p>Stake Assets</p>
          <p>Re-rent VPS</p>
        </div>
      </div>
    </div>
  );
}
