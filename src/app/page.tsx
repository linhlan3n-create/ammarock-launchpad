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
