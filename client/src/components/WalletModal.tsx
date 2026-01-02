import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CyberButton } from "@/components/CyberButton";
import { Zap, Hexagon, ShieldCheck } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { MultiWalletModal } from "./MultiWalletModal";

interface WalletModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WalletModal({ open, onOpenChange }: WalletModalProps) {
  const { connect, isConnecting } = useAuth();
  const [showMultiWallet, setShowMultiWallet] = useState(false);

  const handleConnect = (chain: 'EVS' | 'SOL') => {
    if (chain === 'EVS') {
      setShowMultiWallet(true);
      return;
    }
    
    // Generate mock address for SOL
    const mockAddress = '8x' + Math.random().toString(36).substring(2, 10) + '...' + Math.random().toString(36).substring(2, 6);
    
    connect({ walletAddress: mockAddress, chain }, {
      onSuccess: () => onOpenChange(false)
    });
  };

  const handleMultiWalletConnect = (walletName: string) => {
    const mockAddress = '0x' + Math.random().toString(16).substring(2, 10) + '...' + Math.random().toString(16).substring(2, 6);
    connect({ walletAddress: mockAddress, chain: 'EVS' }, {
      onSuccess: () => {
        setShowMultiWallet(false);
        onOpenChange(false);
      }
    });
  };

  return (
    <>
      <Dialog open={open && !showMultiWallet} onOpenChange={onOpenChange}>
        <DialogContent className="bg-black/90 border border-primary/30 backdrop-blur-xl text-white max-w-md clip-diagonal">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display text-center text-glow text-primary uppercase">
              Initialize Connection
            </DialogTitle>
            <DialogDescription className="text-center font-mono text-muted-foreground">
              Select secure network protocol
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <button
              onClick={() => handleConnect('EVS')}
              disabled={isConnecting}
              className="group relative flex flex-col items-center justify-center p-6 border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all duration-300 rounded-sm hover:border-primary hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] disabled:opacity-50"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <span className="font-display text-xl font-bold tracking-wider">EVS</span>
              <span className="text-xs font-mono text-primary/60 mt-1">EVM Compatible</span>
              
              {/* Corner markers */}
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <button
              onClick={() => handleConnect('SOL')}
              disabled={isConnecting}
              className="group relative flex flex-col items-center justify-center p-6 border border-secondary/20 bg-secondary/5 hover:bg-secondary/10 transition-all duration-300 rounded-sm hover:border-secondary hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] disabled:opacity-50"
            >
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Hexagon className="w-8 h-8 text-secondary" />
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-secondary">SOL</span>
              <span className="text-xs font-mono text-secondary/60 mt-1">Solana Network</span>
              
              {/* Corner markers */}
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
          
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground font-mono">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span>Encrypted Connection Secure</span>
          </div>
        </DialogContent>
      </Dialog>

      <MultiWalletModal 
        open={showMultiWallet} 
        onOpenChange={setShowMultiWallet}
        onConnect={handleMultiWalletConnect}
      />
    </>
  );
}
