import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Transaction as Tx } from "@/lib/transactions";
import * as storage from "@/lib/transactions";

type Transaction = Tx;

interface TransactionsContextValue {
    transactions: Transaction[];
    addTransaction: (tx: Transaction) => void;
    clearTransactions: () => void;
    refresh: () => void;
}

const TransactionsContext = createContext<TransactionsContextValue | undefined>(undefined);

export const TransactionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    const refresh = useCallback(() => {
        try {
            const txs = storage.getTransactions();
            setTransactions(txs);
        } catch (e) {
            console.error("Failed to refresh transactions", e);
        }
    }, []);

    useEffect(() => {
        // Clear any old mock transactions on app init
        try {
            storage.clearTransactions();
        } catch (e) {
            console.error("Failed to clear old transactions", e);
        }
        refresh();
    }, [refresh]);

    const addTransaction = useCallback((tx: Transaction) => {
        try {
            storage.addTransaction(tx);
            setTransactions((prev) => [tx, ...prev].slice(0, 200));
        } catch (e) {
            console.error("Failed to add transaction", e);
        }
    }, []);

    const clearTransactions = useCallback(() => {
        try {
            storage.clearTransactions();
            setTransactions([]);
        } catch (e) {
            console.error("Failed to clear transactions", e);
        }
    }, []);

    return (
        <TransactionsContext.Provider value={{ transactions, addTransaction, clearTransactions, refresh }}>
            {children}
        </TransactionsContext.Provider>
    );
};

export const useTransactions = () => {
    const ctx = useContext(TransactionsContext);
    if (!ctx) throw new Error("useTransactions must be used within TransactionsProvider");
    return ctx;
};
