import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CyberButton } from '@/components/CyberButton';
import { WalletModal } from '@/components/WalletModal';
import { useAuth } from '@/hooks/use-auth';
import { Menu, X, ChevronRight, Terminal, Globe, Shield } from 'lucide-react';
import logoImg from '@assets/logo_1767356286883.png';
import bgImg from '@assets/bg_1767356139056.webp';

// Nav links constant
const NAV_LINKS = [
  { name: 'Whitepaper', href: '#' },
  { name: 'Tokenomics', href: '#' },
  { name: 'FAQ', href: '#' },
  { name: 'Leaderboard', href: '#' },
];

export default function Landing() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const { wallet, disconnect } = useAuth();

  return (
    <div className="min-h-screen relative overflow-x-hidden text-foreground">
      {/* Background with overlay */}
      <div className="fixed inset-0 z-0">
        <img 
          src={bgImg} 
          alt="Cyberpunk City Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.8)_100%)]" />
        
        {/* Animated grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <img src={logoImg} alt="Dragon Booster" className="h-12 w-auto animate-pulse-slow" />
              <div className="hidden md:flex flex-col">
                <span className="font-display font-bold text-xl tracking-widest text-white leading-none">DRAGON</span>
                <span className="font-mono text-xs text-primary tracking-[0.3em] leading-none">BOOSTER</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-mono text-sm text-gray-300 hover:text-primary transition-colors uppercase tracking-wider relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Wallet Button */}
            <div className="hidden md:block">
              {wallet.isConnected ? (
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-end mr-2">
                    <span className="text-[10px] text-muted-foreground font-mono uppercase">Connected via {wallet.chain}</span>
                    <span className="font-mono text-primary font-bold tracking-widest">
                      {wallet.address?.slice(0, 6)}...{wallet.address?.slice(-4)}
                    </span>
                  </div>
                  <CyberButton variant="outline" size="sm" onClick={() => disconnect()} className="border-red-500/50 text-red-400 hover:bg-red-500/10">
                    Disconnect
                  </CyberButton>
                </div>
              ) : (
                <CyberButton glow onClick={() => setIsWalletModalOpen(true)}>
                  Connect Wallet
                </CyberButton>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-300 hover:text-white p-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md font-mono uppercase"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10">
                {wallet.isConnected ? (
                  <CyberButton variant="outline" className="w-full justify-center" onClick={() => disconnect()}>
                    Disconnect ({wallet.address?.slice(0, 6)}...)
                  </CyberButton>
                ) : (
                  <CyberButton className="w-full justify-center" onClick={() => setIsWalletModalOpen(true)}>
                    Connect Wallet
                  </CyberButton>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex items-center justify-center min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            PROTOCOL V2.0 ONLINE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-9xl font-display font-black text-white mb-6 tracking-tight relative"
          >
            <span className="absolute -inset-1 text-primary blur-2xl opacity-30 select-none">DRAGON BOOSTER</span>
            <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              DRAGON BOOSTER
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 font-body leading-relaxed"
          >
            Unlock the next generation of decentralized finance. Stake your claim in the neural network and earn rewards across multiple chains.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <CyberButton size="lg" glow onClick={() => !wallet.isConnected && setIsWalletModalOpen(true)}>
              {wallet.isConnected ? 'ENTER DASHBOARD' : 'CLAIM TOKENS'} <ChevronRight className="ml-2 w-5 h-5" />
            </CyberButton>
            
            <CyberButton variant="outline" size="lg">
              VIEW WHITEPAPER
            </CyberButton>
          </motion.div>

          {/* Features Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
          >
            {[
              { 
                icon: <Terminal className="w-8 h-8 text-primary" />,
                title: "Smart Contracts", 
                desc: "Audited multi-chain contracts ensuring maximum security for your assets." 
              },
              { 
                icon: <Globe className="w-8 h-8 text-secondary" />,
                title: "Cross-Chain", 
                desc: "Seamlessly bridge assets between EVM and Solana networks instantly." 
              },
              { 
                icon: <Shield className="w-8 h-8 text-accent" />,
                title: "Protected Yield", 
                desc: "AI-driven yield optimization protocols to maximize your staking returns." 
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-black/40 border border-white/5 p-6 backdrop-blur-sm hover:bg-white/5 transition-colors group">
                <div className="mb-4 p-3 bg-white/5 rounded-lg inline-block group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 font-body text-lg leading-snug">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-black/80 backdrop-blur-md py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-muted-foreground font-mono text-sm">
            &copy; 2025 DRAGON BOOSTER PROTOCOL. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>

      {/* Dialog */}
      <WalletModal open={isWalletModalOpen} onOpenChange={setIsWalletModalOpen} />
    </div>
  );
}
