import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertUser } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

// Types for our local state
type WalletState = {
  address: string | null;
  chain: 'EVS' | 'SOL' | null;
  isConnected: boolean;
};

const STORAGE_KEY = 'dragon_booster_wallet';

export function useAuth() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  // Initialize state from localStorage if available
  const [wallet, setWallet] = useState<WalletState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : { address: null, chain: null, isConnected: false };
  });

  // Persist to localStorage whenever wallet state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wallet));
  }, [wallet]);

  const connectMutation = useMutation({
    mutationFn: async (data: InsertUser) => {
      const res = await fetch(api.auth.connect.path, {
        method: api.auth.connect.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
           const error = api.auth.connect.responses[400].parse(await res.json());
           throw new Error(error.message);
        }
        throw new Error('Failed to connect wallet');
      }
      
      return api.auth.connect.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      // Update local state
      setWallet({
        address: data.walletAddress,
        chain: data.chain as 'EVS' | 'SOL',
        isConnected: true
      });
      
      toast({
        title: "System Connected",
        description: `Linked to ${data.chain} network: ${data.walletAddress.slice(0, 6)}...`,
        variant: "default",
        className: "border-primary text-primary font-mono",
      });
    },
    onError: (error) => {
      toast({
        title: "Connection Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  const disconnectMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(api.auth.disconnect.path, {
        method: api.auth.disconnect.method,
      });
      if (!res.ok) throw new Error('Failed to disconnect');
      return api.auth.disconnect.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      setWallet({ address: null, chain: null, isConnected: false });
      localStorage.removeItem(STORAGE_KEY);
      
      toast({
        title: "System Disconnected",
        description: "Wallet link terminated.",
        className: "font-mono",
      });
    }
  });

  return {
    wallet,
    connect: connectMutation.mutate,
    disconnect: disconnectMutation.mutate,
    isConnecting: connectMutation.isPending,
  };
}
