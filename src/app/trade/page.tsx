'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import Link from 'next/link';

export default function TradePage() {
  const { isConnected } = useAccount();
  const [amount, setAmount] = useState('');
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [quote, setQuote] = useState<any>(null);

  const handleQuote = () => {
    if (!amount) return alert('Enter amount');
    // Mock quote – real SDK quote will be integrated later
    setQuote({
      amountIn: amount,
      amountOut: (parseFloat(amount) * (side === 'buy' ? 1200 : 0.0008)).toFixed(4),
      fee: (parseFloat(amount) * 0.015).toFixed(4),
      side,
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-violet-50 to-white p-6">
      <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl p-8 border border-violet-100">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-violet-700">Trade</h1>
          <Link href="/" className="text-sm text-violet-600 hover:underline">← Back</Link>
        </div>

        {!isConnected ? (
          <p className="text-center text-gray-500 py-10">Please connect your wallet first.</p>
        ) : (
          <div className="space-y-5">
            <div className="flex gap-2">
              <button
                onClick={() => setSide('buy')}
                className={`flex-1 py-2.5 rounded-xl font-medium ${side === 'buy' ? 'bg-violet-600 text-white' : 'bg-gray-100'}`}
              >
                Buy
              </button>
              <button
                onClick={() => setSide('sell')}
                className={`flex-1 py-2.5 rounded-xl font-medium ${side === 'sell' ? 'bg-violet-600 text-white' : 'bg-gray-100'}`}
              >
                Sell
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Amount (ETH)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.1"
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-violet-500 outline-none"
              />
            </div>

            <button
              onClick={handleQuote}
              className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium"
            >
              Get Quote
            </button>

            {quote && (
              <div className="mt-6 p-5 bg-violet-50 rounded-2xl text-sm">
                <p className="font-semibold mb-2">Quote Preview</p>
                <p>Side: {quote.side.toUpperCase()}</p>
                <p>You pay: {quote.amountIn} ETH</p>
                <p>You receive: ~{quote.amountOut} tokens</p>
                <p>Estimated fee (1.5%): {quote.fee} ETH</p>
                <p className="mt-3 text-xs text-gray-500">Preview only. Real bonding curve quote from Ammora SDK coming next.</p>
                <button className="mt-4 w-full py-2.5 bg-green-600 text-white rounded-xl">
                  Confirm {quote.side === 'buy' ? 'Buy' : 'Sell'} (coming soon)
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
