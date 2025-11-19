import { useState, useEffect, useCallback, useRef } from 'react';
import {
    initializeFedimint,
    getBalance,
    sendBitcoin,
    getReceiveAddress,
    getTransactionHistory,
    disconnectFedimint,
} from '@/lib/fedimint-wallet';
import { toast } from 'sonner';

interface WalletTransaction {
    id: string;
    type: 'send' | 'receive';
    amount: number;
    address: string;
    date: string;
    status: 'completed' | 'pending' | 'failed';
}

interface UseBitcoinWalletReturn {
    isInitialized: boolean;
    isLoading: boolean;
    error: string | null;
    balance: number;
    receiveAddress: string;
    transactions: WalletTransaction[];
    refreshBalance: () => Promise<number>;
    refreshReceiveAddress: () => Promise<string>;
    refreshTransactions: () => Promise<WalletTransaction[]>;
    sendFunds: (toAddress: string, amountSats: number) => Promise<string | null>;
}

export const useBitcoinWallet = (federationUrl?: string): UseBitcoinWalletReturn => {
    const [isInitialized, setIsInitialized] = useState(false);
    const [balance, setBalance] = useState(0);
    const [receiveAddress, setReceiveAddress] = useState('');
    const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const initializationAttempted = useRef(false);

    // Initialize Fedimint on mount
    useEffect(() => {
        // Prevent multiple initialization attempts
        if (initializationAttempted.current) {
            return;
        }
        initializationAttempted.current = true;

        const initWallet = async () => {
            try {
                setIsLoading(true);
                setError(null);

                // Use default Fedimint testnet if no URL provided
                // In production, update this to point to your federation
                const url = federationUrl || 'wss://testnet.fedimint.org';

                console.log(`Initializing Bitcoin wallet with federation: ${url}`);

                await initializeFedimint(url);
                setIsInitialized(true);

                // Load initial data
                const [btcBalance, addr, txHistory] = await Promise.allSettled([
                    getBalance(),
                    getReceiveAddress(),
                    getTransactionHistory(50)
                ]).then(results => [
                    results[0].status === 'fulfilled' ? results[0].value : 0,
                    results[1].status === 'fulfilled' ? results[1].value : '',
                    results[2].status === 'fulfilled' ? results[2].value : []
                ]);

                setBalance(btcBalance);
                setReceiveAddress(addr);

                // Map transaction history
                const mappedTxs = (txHistory as any[]).map((tx: any) => ({
                    id: tx.id || `tx-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
                    type: tx.direction === 'sent' ? 'send' as const : 'receive' as const,
                    amount: tx.amount || 0,
                    address: tx.address || '',
                    date: new Date(tx.timestamp || Date.now()).toISOString(),
                    status: (tx.status || 'completed') as 'completed' | 'pending' | 'failed',
                }));
                setTransactions(mappedTxs);

            } catch (err) {
                const errorMsg = err instanceof Error ? err.message : 'Failed to initialize wallet';
                setError(errorMsg);
                console.error('Wallet initialization error:', err);
                // Don't show toast on initialization - user might not have federation access yet
                // toast.error(errorMsg);
            } finally {
                setIsLoading(false);
            }
        };

        initWallet();

        // Cleanup on unmount
        return () => {
            disconnectFedimint().catch(err => console.error('Cleanup error:', err));
        };
    }, [federationUrl]);

    const refreshBalance = useCallback(async () => {
        try {
            const btcBalance = await getBalance();
            setBalance(btcBalance);
            return btcBalance;
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'Failed to fetch balance';
            setError(errorMsg);
            console.error('Balance fetch error:', err);
            return 0;
        }
    }, []);

    const refreshReceiveAddress = useCallback(async () => {
        try {
            const address = await getReceiveAddress();
            setReceiveAddress(address);
            return address;
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'Failed to get receive address';
            setError(errorMsg);
            console.error('Receive address error:', err);
            return '';
        }
    }, []);

    const refreshTransactions = useCallback(async () => {
        try {
            const history = await getTransactionHistory(50);

            // Map Fedimint transactions to our format
            const mappedTxs: WalletTransaction[] = (history as any[]).map((tx: any) => ({
                id: tx.id || `tx-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
                type: tx.direction === 'sent' ? 'send' : 'receive',
                amount: tx.amount || 0,
                address: tx.address || '',
                date: new Date(tx.timestamp || Date.now()).toISOString(),
                status: tx.status || 'completed',
            }));

            setTransactions(mappedTxs);
            return mappedTxs;
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'Failed to fetch transactions';
            setError(errorMsg);
            console.error('Transaction history error:', err);
            return [];
        }
    }, []);

    const sendFunds = useCallback(
        async (toAddress: string, amountSats: number) => {
            if (!isInitialized) {
                const msg = 'Wallet not initialized';
                setError(msg);
                toast.error(msg);
                return null;
            }

            if (!toAddress || amountSats <= 0) {
                const msg = 'Invalid address or amount';
                setError(msg);
                toast.error(msg);
                return null;
            }

            try {
                setIsLoading(true);
                setError(null);

                console.log(`Sending ${amountSats} sats to ${toAddress}`);

                const txId = await sendBitcoin(toAddress, amountSats);

                if (!txId) {
                    throw new Error('Transaction failed - no transaction ID returned');
                }

                toast.success(`Sent ${amountSats} sats to ${toAddress}`);

                // Refresh balance and transactions after send
                await Promise.all([
                    refreshBalance(),
                    refreshTransactions()
                ]);

                return txId;
            } catch (err) {
                const errorMsg = err instanceof Error ? err.message : 'Failed to send Bitcoin';
                setError(errorMsg);
                toast.error(errorMsg);
                console.error('Send error:', err);
                return null;
            } finally {
                setIsLoading(false);
            }
        },
        [isInitialized, refreshBalance, refreshTransactions]
    );

    return {
        isInitialized,
        isLoading,
        error,
        balance,
        receiveAddress,
        transactions,
        refreshBalance,
        refreshReceiveAddress,
        refreshTransactions,
        sendFunds,
    };
};
