'use client';

import { useState } from 'react';
import Web3 from 'web3';

export default function MintWidget({ sign }: { sign: string }) {
  const [status, setStatus] = useState<string | null>(null);

  async function mint() {
    if (!(window as any).ethereum) {
      alert('Install MetaMask first');
      return;
    }
    try {
      setStatus('Connecting wallet...');
      const web3 = new Web3((window as any).ethereum);
      const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
      const account = accounts[0];

      // Example: simple local transaction (this is placeholder)
      // In a real app, call backend to mint (backend does private key signing) or call contract directly with ABI
      setStatus('Sending fake tx (demo)...');
      // Example: send 0 wei tx to self (no effect) to show metamask popup
      const tx = await web3.eth.sendTransaction({ from: account, to: account, value: '0' });
      setStatus(`Tx success: ${tx.transactionHash}`);
    } catch (err: any) {
      console.error(err);
      setStatus('Error: ' + (err?.message ?? String(err)));
    }
  }

  return (
    <div className="mt-3">
      <button onClick={mint} className="px-3 py-1 rounded bg-yellow-400 text-black">
        Mint {sign} Horoscope (demo)
      </button>
      {status && <p className="text-xs text-gray-300 mt-2">{status}</p>}
    </div>
  );
}
