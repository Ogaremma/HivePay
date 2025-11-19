export interface Transaction {
    id: string;
    date: string;
    recipients: number;
    amount: string; // sats as string or number string
    status: "completed" | "pending" | "failed";
}

const STORAGE_KEY = "hivepay_transactions";

export const getTransactions = (): Transaction[] => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw) as Transaction[];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error("Failed to read transactions from storage", e);
        return [];
    }
};

export const saveTransactions = (txs: Transaction[]) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(txs));
    } catch (e) {
        console.error("Failed to save transactions", e);
    }
};

export const addTransaction = (tx: Transaction) => {
    const existing = getTransactions();
    // Prepend new transaction
    const updated = [tx, ...existing];
    // Keep last 200
    const trimmed = updated.slice(0, 200);
    saveTransactions(trimmed);
};

export const clearTransactions = () => {
    localStorage.removeItem(STORAGE_KEY);
};
