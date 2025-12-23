import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Wallet, LogOut } from 'lucide-react';

interface BalanceData {
    address: string;
    balance: Array<{
        assetCode: string;
        balance: string;
    }>;
}

interface BalanceDashboardProps {
    data: BalanceData;
    onDisconnect: () => void;
}

export const BalanceDashboard: React.FC<BalanceDashboardProps> = ({ data, onDisconnect }) => {
    return (
        <div className="w-full max-w-4xl mx-auto p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                        <Wallet className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Wallet Overview</h2>
                        <p className="text-sm text-slate-400 font-mono tracking-wide">
                            {data.address.slice(0, 6)}...{data.address.slice(-4)}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-full border border-green-500/20">
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </div>
                        <span className="text-xs font-medium text-green-400">Live</span>
                    </div>
                    <button
                        onClick={onDisconnect}
                        className="flex items-center gap-2 px-4 py-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-lg text-sm text-red-400 hover:text-red-300 transition-all ml-auto md:ml-0"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Disconnect</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence>
                    {data.balance.map((item, index) => (
                        <motion.div
                            key={item.assetCode + index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-slate-800/50 rounded-lg">
                                    <Activity className="w-5 h-5 text-purple-400" />
                                </div>
                                <span className="text-xs font-medium text-slate-500 uppercase">{item.assetCode}</span>
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-2xl font-bold text-white tracking-tight">
                                    {parseFloat(item.balance).toLocaleString(undefined, { maximumFractionDigits: 6 })}
                                </h3>
                                <p className="text-sm text-slate-400 font-medium truncate">
                                    {item.assetCode}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};
