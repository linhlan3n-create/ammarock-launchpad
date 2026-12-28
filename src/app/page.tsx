export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <h1 className="text-4xl font-bold text-violet-700 mb-4">ammarock</h1>
        <p className="text-lg text-gray-600 mb-6">
          GIWA Sepolia Launchpad
        </p>
        <p className="text-sm text-gray-500 mb-8">
          Token launchpad built with the Ammora SDK
        </p>

        <div className="space-y-4">
          <div className="p-4 bg-violet-50 rounded-lg">
            <p className="font-medium">Chain: GIWA Sepolia (91342)</p>
            <p className="text-sm text-gray-600">Owner fee: 1.5%</p>
          </div>
          <p className="text-sm text-gray-500">
            Wallet connection, token creation, bonding curve trading and graduation will be added in next steps.
          </p>
        </div>
      </div>

      {/* Powered by Ammora - bắt buộc theo yêu cầu Builder Program */}
      <footer className="mt-12 text-center text-sm text-gray-500">
        Powered by Ammora
      </footer>
    </main>
  );
}
