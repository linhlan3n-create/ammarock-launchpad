'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import Link from 'next/link';

export default function CreatePage() {
  const { isConnected, address } = useAccount();
  const [name, setName] = useState('');
  const [symbol, setSymbol] = useState('');
  const [preview, setPreview] = useState(false);

  const handlePreview = () => {
    if (!name || !symbol) return alert('Please fill token name and symbol');
    setPreview(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-violet-50 to-white p-6">
      <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl p-8 border border-violet-100">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-violet-700">Create Token</h1>
          <Link href="/" className="text-sm text-violet-600 hover:underline">← Back</Link>
        </div>

        {!isConnected ? (
          <p className="text-center text-gray-500 py-10">Please connect your wallet first on the home page.</p>
        ) : (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">Token Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ammarock Token"
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Symbol</label>
              <input
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                placeholder="e.g. AROCK"
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none"
              />
            </div>

            <button
              onClick={handlePreview}
              className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium"
            >
              Preview Launch
            </button>

            {preview && (
              <div className="mt-6 p-5 bg-violet-50 rounded-2xl text-sm">
                <p className="font-semibold mb-2">Transaction Preview</p>
                <p>Name: {name}</p>
                <p>Symbol: {symbol}</p>
                <p>Creator: {address?.slice(0, 6)}...{address?.slice(-4)}</p>
                <p>Fee: 1.5% (or supported preset)</p>
                <p className="mt-3 text-xs text-gray-500">This is a preview. Real SDK transaction will be added next.</p>
                <button className="mt-4 w-full py-2.5 bg-green-600 text-white rounded-xl">
                  Confirm & Create (coming soon)
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="mt-10 text-center text-sm text-gray-500">Powered by Ammora</footer>
    </main>
  );
}
