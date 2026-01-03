import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Search, Info, ExternalLink, ChevronRight, X } from "lucide-react";
import metamaskLogo from "@/assets/metamask.png";
import walletConnectLogo from "@/assets/walletconnect.png";
import coinbaseLogo from "@/assets/coinbase.png";
import trustWalletLogo from "@/assets/trustwallet.png";
import bitgetLogo from "@/assets/bitget.png";
import okxLogo from "@/assets/okx.png";
import qrSample from "@/assets/qr-metamask.png";

interface MultiWalletModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConnect: (walletName: string) => void;
}

const WALLETS = {
  recommended: [
    { name: "MetaMask", icon: metamaskLogo, id: "metamask" },
    { name: "WalletConnect", icon: walletConnectLogo, id: "walletconnect" },
    { name: "Coinbase Wallet", icon: coinbaseLogo, id: "coinbase" },
  ],
  other: [
    { name: "Trust Wallet", icon: trustWalletLogo, id: "trust" },
    { name: "Bitget Wallet", icon: bitgetLogo, id: "bitget" },
    { name: "OKX Wallet", icon: okxLogo, id: "okx" },
  ]
};

export function MultiWalletModal({ open, onOpenChange, onConnect }: MultiWalletModalProps) {
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);

  const handleWalletSelect = (walletId: string) => {
    setSelectedWallet(walletId);
    if (walletId !== 'metamask') {
       onConnect(walletId);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[800px] p-0 overflow-hidden bg-[#1a1a1a] border-none text-white flex h-[500px]">
        {/* Left Side: Wallet List */}
        <div className="w-[45%] border-r border-white/10 flex flex-col">
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Connect a Wallet</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="text" 
                placeholder="Search" 
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-white/20"
              />
            </div>
          </div>
          
          <ScrollArea className="flex-1 px-4">
            <div className="space-y-6 pb-6">
              <div>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-2 px-2">Recommended</p>
                <div className="space-y-1">
                  {WALLETS.recommended.map((wallet) => (
                    <button
                      key={wallet.id}
                      onClick={() => handleWalletSelect(wallet.id)}
                      className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${selectedWallet === wallet.id ? 'bg-blue-600' : 'hover:bg-white/5'}`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
                        {wallet.icon && <img src={wallet.icon} alt={wallet.name} className="w-6 h-6 object-contain" />}
                      </div>
                      <span className="font-semibold text-sm">{wallet.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-2 px-2">Other</p>
                <div className="space-y-1">
                  {WALLETS.other.map((wallet) => (
                    <button
                      key={wallet.id}
                      onClick={() => handleWalletSelect(wallet.id)}
                      className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors text-white/60"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
                        {wallet.icon && <img src={wallet.icon} alt={wallet.name} className="w-6 h-6 object-contain" />}
                      </div>
                      <span className="font-semibold text-sm">{wallet.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Right Side: Info / QR */}
        <div className="flex-1 bg-[#121212] p-8 flex flex-col items-center justify-center relative">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-4 right-4 text-white/40 hover:text-white"
            onClick={() => onOpenChange(false)}
          >
            <X className="w-5 h-5" />
          </Button>

          {selectedWallet === 'metamask' ? (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
              <h3 className="text-xl font-bold mb-6">Scan with MetaMask</h3>
              <div className="bg-white p-4 rounded-2xl mb-6 relative group">
                <img src={qrSample} alt="QR Code" className="w-48 h-48" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 backdrop-blur-[2px]">
                   <img src={metamaskLogo} alt="MetaMask" className="w-12 h-12" />
                </div>
              </div>
              <div className="flex items-center justify-between w-full max-w-[240px]">
                <span className="text-sm text-white/60">Don't have MetaMask?</span>
                <Button size="sm" className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-xs h-7 px-3">GET</Button>
              </div>
              <div className="mt-8 p-3 rounded-lg bg-white/5 border border-white/10 text-left w-full max-w-[280px]">
                <h4 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2">High-Level Architecture</h4>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 h-4 w-4 rounded flex items-center justify-center shrink-0">1</span>
                    <p className="text-[10px] text-white/60"><span className="text-white font-medium">Frontend:</span> Receives proof from wallet & forwards to server.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 h-4 w-4 rounded flex items-center justify-center shrink-0">2</span>
                    <p className="text-[10px] text-white/60"><span className="text-white font-medium">Wallet:</span> Creates secure signature without sharing private keys.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 h-4 w-4 rounded flex items-center justify-center shrink-0">3</span>
                    <p className="text-[10px] text-white/60"><span className="text-white font-medium">Backend:</span> Verifies signature and creates your login session.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : selectedWallet ? (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300 max-w-[320px]">
              <h3 className="text-xl font-bold mb-6">Scan with your Wallet</h3>
              <div className="bg-white p-4 rounded-2xl mb-6">
                <img src={qrSample} alt="WalletConnect QR" className="w-48 h-48" />
              </div>
              <div className="text-center space-y-4">
                <p className="text-sm font-semibold text-white">It is a WalletConnect QR code</p>
                <p className="text-xs text-white/60 leading-relaxed">
                  It allows you to link your {WALLETS.recommended.find(w => w.id === selectedWallet)?.name || WALLETS.other.find(w => w.id === selectedWallet)?.name || 'wallet'} mobile app to the website you’re visiting on desktop
                </p>
                <p className="text-xs text-white/40 leading-relaxed italic">
                  It does NOT contain your private keys or funds
                </p>
                <div className="mt-6 p-3 rounded-lg bg-white/5 border border-white/10 text-left">
                  <h4 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2">High-Level Architecture</h4>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <span className="text-[10px] bg-blue-500/20 text-blue-400 h-4 w-4 rounded flex items-center justify-center shrink-0">1</span>
                      <p className="text-[10px] text-white/60"><span className="text-white font-medium">Frontend:</span> Receives proof from wallet & forwards to server.</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[10px] bg-blue-500/20 text-blue-400 h-4 w-4 rounded flex items-center justify-center shrink-0">2</span>
                      <p className="text-[10px] text-white/60"><span className="text-white font-medium">Wallet:</span> Creates secure signature without sharing private keys.</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[10px] bg-blue-500/20 text-blue-400 h-4 w-4 rounded flex items-center justify-center shrink-0">3</span>
                      <p className="text-[10px] text-white/60"><span className="text-white font-medium">Backend:</span> Verifies signature and creates your login session.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center space-y-8">
              <h3 className="text-xl font-bold">What is a Wallet?</h3>
              
              <div className="space-y-6 text-left max-w-[280px]">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <img src={coinbaseLogo} className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">A Home for your Digital Assets</h4>
                    <p className="text-xs text-white/40 leading-relaxed">Wallets are used to send, receive, store, and display digital assets like Ethereum and NFTs.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <img src={trustWalletLogo} className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">A New Way to Log In</h4>
                    <p className="text-xs text-white/40 leading-relaxed">Instead of creating new accounts and passwords on every website, just connect your wallet.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 w-full pt-4">
                <Button className="w-full max-w-[200px] bg-blue-600 hover:bg-blue-700 font-bold rounded-xl">Get a Wallet</Button>
                <Button variant="ghost" className="text-blue-500 text-xs font-bold hover:bg-transparent">Learn More</Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
