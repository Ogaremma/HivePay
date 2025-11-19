// Fedimint Bitcoin Wallet Service
// Properly handles dynamic async module loading and Fedimint SDK API calls

type FedimintClient = any;

let fedimintClient: FedimintClient | null = null;
let modulesLoaded = false;
let FedimintClientClass: any = null;
let TransportWebClass: any = null;

/**
 * Lazy-load Fedimint modules when needed (handles WASM bundling)
 */
const loadFedimintModules = async () => {
    if (modulesLoaded) {
        return { FedimintClient: FedimintClientClass, TransportWeb: TransportWebClass };
    }

    try {
        // Dynamic imports for WASM compatibility
        const coreModule = await import("@fedimint/core");
        const transportModule = await import("@fedimint/transport-web");

        FedimintClientClass = coreModule.FedimintClient;
        TransportWebClass = transportModule.TransportWeb;

        if (!FedimintClientClass || !TransportWebClass) {
            throw new Error("Failed to load required Fedimint classes");
        }

        modulesLoaded = true;
        console.log("Fedimint modules loaded successfully");

        return { FedimintClient: FedimintClientClass, TransportWeb: TransportWebClass };
    } catch (error) {
        console.error("Failed to load Fedimint modules:", error);
        throw new Error(`Fedimint SDK loading failed: ${error instanceof Error ? error.message : String(error)}`);
    }
};

/**
 * Initialize Fedimint client for Bitcoin wallet operations
 * This connects to a Fedimint federation via WebSocket transport
 */
export const initializeFedimint = async (federationUrl: string) => {
    try {
        if (fedimintClient) {
            console.log("Fedimint client already initialized, returning existing instance");
            return fedimintClient;
        }

        console.log(`Initializing Fedimint with URL: ${federationUrl}`);

        // Load Fedimint modules dynamically
        const { FedimintClient, TransportWeb } = await loadFedimintModules();

        // Create transport for WebSocket communication
        const transport = new TransportWeb(federationUrl);

        // Create Fedimint client with proper config
        fedimintClient = await FedimintClient.init({
            serverUrl: federationUrl,
            transport: transport,
        });

        console.log("Fedimint client initialized successfully");
        return fedimintClient;
    } catch (error) {
        fedimintClient = null;
        const errorMsg = error instanceof Error ? error.message : String(error);
        console.error("Fedimint initialization failed:", errorMsg);
        throw error;
    }
};

/**
 * Get the Fedimint client instance
 */
export const getFedimintClient = (): FedimintClient | null => {
    return fedimintClient;
};

/**
 * Get Bitcoin wallet balance from Fedimint
 * @returns Balance in satoshis
 */
export const getBalance = async (): Promise<number> => {
    try {
        if (!fedimintClient) {
            throw new Error("Fedimint client not initialized");
        }

        // Query the wallet info from Fedimint
        const walletInfo = await fedimintClient.info();

        // Extract balance - convert from millisatoshis to satoshis if needed
        const balanceMsats = walletInfo?.wallet?.balance || 0;
        const balanceSats = Math.floor(balanceMsats / 1000);

        console.log(`Current balance: ${balanceSats} sats (${balanceMsats} msats)`);
        return balanceSats;
    } catch (error) {
        console.error("Failed to get balance:", error);
        // Return 0 as fallback, don't throw
        return 0;
    }
};

/**
 * Send Bitcoin via Fedimint
 * @param address Recipient Bitcoin address
 * @param amountSats Amount in satoshis
 * @param feeSats Network fee in satoshis (optional)
 * @returns Transaction ID
 */
export const sendBitcoin = async (
    address: string,
    amountSats: number,
    feeSats: number = 0
): Promise<string> => {
    try {
        if (!fedimintClient) {
            throw new Error("Fedimint client not initialized");
        }

        if (!address || amountSats <= 0) {
            throw new Error("Invalid address or amount");
        }

        // Convert to millisatoshis for Fedimint API
        const amountMsats = amountSats * 1000;
        const feeMsats = feeSats * 1000;

        console.log(`Sending ${amountSats} sats to ${address}...`);

        // Execute the send operation
        const txId = await fedimintClient.send({
            address: address,
            amount: amountMsats,
            fee: feeMsats,
        });

        if (!txId) {
            throw new Error("Transaction failed - no transaction ID returned");
        }

        console.log(`Bitcoin sent successfully. TxID: ${txId}`);
        return txId;
    } catch (error) {
        const errorMsg = error instanceof Error ? error.message : String(error);
        console.error("Failed to send Bitcoin:", errorMsg);
        throw error;
    }
};

/**
 * Generate new Bitcoin receive address from Fedimint wallet
 * @returns Bitcoin address
 */
export const getReceiveAddress = async (): Promise<string> => {
    try {
        if (!fedimintClient) {
            throw new Error("Fedimint client not initialized");
        }

        // Get new address from Fedimint
        const address = await fedimintClient.nextAddress();

        if (!address) {
            throw new Error("Failed to generate receive address");
        }

        console.log(`Generated new address: ${address}`);
        return address;
    } catch (error) {
        console.error("Failed to get receive address:", error);
        // Return empty string as fallback
        return "";
    }
};

/**
 * Get transaction history from Fedimint
 * @param limit Maximum number of transactions to fetch
 * @returns Array of transactions
 */
export const getTransactionHistory = async (limit: number = 50): Promise<any[]> => {
    try {
        if (!fedimintClient) {
            throw new Error("Fedimint client not initialized");
        }

        // Query transaction history
        const history = await fedimintClient.getTransactions({
            limit: limit,
        });

        if (!Array.isArray(history)) {
            console.warn("Transaction history is not an array, returning empty");
            return [];
        }

        console.log(`Fetched ${history.length} transactions`);
        return history;
    } catch (error) {
        console.error("Failed to get transaction history:", error);
        // Return empty array as fallback
        return [];
    }
};

/**
 * Disconnect Fedimint client and cleanup resources
 */
export const disconnectFedimint = async () => {
    try {
        if (fedimintClient) {
            if (typeof fedimintClient.disconnect === "function") {
                await fedimintClient.disconnect();
            }
            fedimintClient = null;
            console.log("Fedimint client disconnected");
        }
    } catch (error) {
        console.error("Error during Fedimint disconnect:", error);
    }
};
