'use client';

import { useState, useEffect } from 'react';
import Web3 from 'web3';

export default function WalletConnectButton() {
  const [account, setAccount] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [web3, setWeb3] = useState<Web3 | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ((window as any).ethereum) {
      const w3 = new Web3((window as any).ethereum);
      setWeb3(w3);
      // if already connected, set account(s)
      (window as any).ethereum.request({ method: 'eth_accounts' }).then((accs: string[]) => {
        if (accs && accs.length) setAccount(accs[0]);
      });
      (window as any).ethereum.request({ method: 'eth_chainId' }).then((id: string) => {
        setChainId(parseInt(id, 16));
      });

      // handle account change
      (window as any).ethereum.on?.('accountsChanged', (accounts: string[]) => {
        setAccount(accounts[0] ?? null);
      });

      (window as any).ethereum.on?.('chainChanged', (chainHex: string) => {
        setChainId(parseInt(chainHex, 16));
      });
    }
  }, []);

  async function connect() {
    try {
      if (!(window as any).ethereum) {
        alert('MetaMask not installed. Install it and try again.');
        return;
      }
      const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
      const w3 = new Web3((window as any).ethereum);
      setWeb3(w3);
      const id = await (window as any).ethereum.request({ method: 'eth_chainId' });
      setChainId(parseInt(id, 16));
    } catch (err) {
      console.error('Wallet connect error', err);
    }
  }

  function shortAddr(addr: string) {
    return addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : '';
  }

  return (
    <div className="flex items-center gap-3">
      {account ? (
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-300">{shortAddr(account)}</div>
          <div className="text-xs text-gray-400">chain: {chainId ?? '—'}</div>
        </div>
      ) : (
        <button
          onClick={connect}
          className="px-4 py-2 rounded-2xl bg-yellow-400 text-black font-semibold shadow"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
}
