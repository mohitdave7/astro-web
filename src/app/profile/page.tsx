"use client";
import { useAccount, useDisconnect } from "wagmi";

export default function Profile() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  if (!isConnected) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold">Please connect your wallet</h1>
      </div>
    );
  }

  return (
    <div className="p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">👤 Profile</h1>
      <div className="bg-white text-black rounded-xl shadow-lg p-6 w-96 text-center">
        <p className="mb-2">
          <span className="font-semibold">Wallet Address:</span>
          <br />
          <span className="text-sm text-gray-700 break-all">{address}</span>
        </p>
        <button
          onClick={() => disconnect()}
          className="mt-4 px-6 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition"
        >
          🔒 Sign Out
        </button>
      </div>
    </div>
  );
}
