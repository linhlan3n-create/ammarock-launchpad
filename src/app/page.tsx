'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <main className="min-h-screen bg-gradient-to-b from-violet-50 to-white flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-violet-100">
        <h1 className="text-5xl font-extrabold text-violet-700 mb-2">ammarock</h1>
        <p className="text-lg text-gray-600 mb-1">GIWA Sepolia Launchpad</p>
        <p className="text-sm text-gray-500 mb-8">Powered by Ammora SDK</p>

        <div className="bg-violet-50 rounded-2xl p-5 mb-8">
          <p className="font-semibold text-violet-900">Chain: GIWA Sepolia (91342)</p>
          <p className="text-sm text-violet-700 mt-1">Owner fee: 1.5%</p>
        </div>

        {isConnected ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Connected: <span className="font-mono">{address?.slice(0, 6)}...{address?.slice(-4)}</span>
            </p>
            <button
              onClick={() => disconnect()}
              className="w-full py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={() => connect({ connector: connectors[0] })}
            className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium transition"
          >
            Connect Wallet
          </button>
        )}

        <div className="mt-8 flex gap-3">
          <a href="/create" className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-medium transition">
            Create Token
          </a>
          <a href="/trade" className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-medium transition">
            Trade
          </a>
        </div>
      </div>

      <footer className="mt-10 text-sm text-gray-500">
        Powered by Ammora
      </footer>
    </main>
  );
}
