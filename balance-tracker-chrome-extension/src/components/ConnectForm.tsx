import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

interface ConnectFormProps {
    isLoading: boolean;
    onSubmit: (data: FormData) => void;
}

export interface FormData {
    address: string;
    chain: string;
    chainType: 'mainnet' | 'testnet';
}

const CHAINS = ['aptos', 'algorand', 'stellar', 'solana'];

export const ConnectForm: React.FC<ConnectFormProps> = ({ isLoading, onSubmit }) => {
    const [address, setAddress] = useState('');
    const [chain, setChain] = useState('');
    const [chainType, setChainType] = useState<'mainnet' | 'testnet' | ''>('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!address || !chain || !chainType) return;
        onSubmit({
            address,
            chain,
            chainType: chainType as 'mainnet' | 'testnet'
        });
    };

    const isFormValid = address && chain && chainType;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl"
        >
            <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                Balance Tracker
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Wallet Address
                    </label>
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-100 placeholder-slate-500"
                        placeholder="Enter wallet address..."
                        disabled={isLoading}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Chain
                        </label>
                        <div className="relative">
                            <select
                                value={chain}
                                onChange={(e) => setChain(e.target.value)}
                                className={clsx(
                                    "w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 outline-none transition-all",
                                    chain ? "text-slate-100" : "text-slate-500"
                                )}
                                disabled={isLoading}
                            >
                                <option value="" disabled>Select Chain</option>
                                {CHAINS.map((c) => (
                                    <option key={c} value={c}>
                                        {c.charAt(0).toUpperCase() + c.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Network
                        </label>
                        <div className="relative">
                            <select
                                value={chainType}
                                onChange={(e) => setChainType(e.target.value as 'mainnet' | 'testnet')}
                                className={clsx(
                                    "w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 outline-none transition-all",
                                    chainType ? "text-slate-100" : "text-slate-500"
                                )}
                                disabled={isLoading}
                            >
                                <option value="" disabled>Select Network</option>
                                <option value="mainnet">Mainnet</option>
                                <option value="testnet">Testnet</option>
                            </select>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading || !isFormValid}
                    className={clsx(
                        "w-full py-4 rounded-lg font-semibold text-white transition-all transform active:scale-[0.98]",
                        isLoading
                            ? "bg-slate-700 cursor-not-allowed"
                            : !isFormValid
                                ? "bg-slate-700 cursor-not-allowed opacity-50"
                                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/25"
                    )}
                >
                    {isLoading ? (
                        <div className="flex items-center justify-center gap-2">
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Connecting...</span>
                        </div>
                    ) : (
                        "Start Tracking"
                    )}
                </button>
            </form>
        </motion.div>
    );
};
