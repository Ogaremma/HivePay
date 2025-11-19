import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { useTransactions } from "@/context/TransactionsContext";
import { useBitcoinWallet } from "@/hooks/use-bitcoin-wallet";

const isValidAddress = (address: string) => {
    if (!address) return false;
    const lightningEmailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const hivePayRegex = /^[a-zA-Z0-9._-]+\.hive\.pay$/i;
    const lnInvoice = /^lnbc[0-9a-zA-Z]+$/i;
    // Bitcoin address (P2PKH, P2SH, P2WPKH)
    const bitcoinAddress = /^(1|3|bc1)[a-zA-Z0-9]{25,62}$/;
    return lightningEmailRegex.test(address) || hivePayRegex.test(address) || lnInvoice.test(address) || bitcoinAddress.test(address);
};

const isBitcoinAddress = (address: string) => {
    const bitcoinAddress = /^(1|3|bc1)[a-zA-Z0-9]{25,62}$/;
    return bitcoinAddress.test(address);
};

const Pay = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const defaultToken = params.get("token") || "lightning";
    const { addTransaction } = useTransactions();
    const { sendFunds: sendBitcoinFunds, isLoading: walletLoading } = useBitcoinWallet();

    const [address, setAddress] = useState("");
    const [amount, setAmount] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    const handleSend = async () => {
        if (!isValidAddress(address)) {
            toast.error("Invalid address format");
            return;
        }
        if (!amount || parseFloat(amount) <= 0) {
            toast.error("Enter an amount greater than 0");
            return;
        }

        setIsProcessing(true);
        try {
            // Check if this is a Bitcoin address and we're on Bitcoin wallet
            if (isBitcoinAddress(address) || defaultToken === "bitcoin") {
                // Send via Fedimint Bitcoin wallet
                const amountSats = parseInt(amount);
                const txId = await sendBitcoinFunds(address, amountSats);

                if (!txId) {
                    toast.error("Bitcoin send failed");
                    setIsProcessing(false);
                    return;
                }

                // Add to transaction history
                const tx = {
                    id: txId,
                    date: new Date().toISOString(),
                    recipients: 1,
                    amount: amount,
                    status: "completed" as const,
                };
                addTransaction(tx);
                toast.success(`Sent ${amount} sats to ${address}`);
                setIsProcessing(false);
                navigate("/wallet");
            } else {
                // Lightning payment (simulated)
                setTimeout(() => {
                    const tx = {
                        id: `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
                        date: new Date().toISOString(),
                        recipients: 1,
                        amount: amount,
                        status: "completed" as const,
                    };
                    addTransaction(tx);
                    toast.success(`Sent ${amount} sats to ${address}`);
                    setIsProcessing(false);
                    navigate("/wallet");
                }, 800);
            }
        } catch (error) {
            setIsProcessing(false);
            const errorMsg = error instanceof Error ? error.message : "Payment failed";
            toast.error(errorMsg);
            console.error("Payment error:", error);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8 max-w-lg">
                <Card>
                    <CardHeader>
                        <CardTitle>Pay a Single Address</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label>Recipient Address</Label>
                            <Input
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder={defaultToken === "bitcoin" ? "Bitcoin address or 1A1z..." : "yourname.blink.sv, yourname.hive.pay, or lnbc1..."}
                                disabled={isProcessing || walletLoading}
                            />
                        </div>

                        <div>
                            <Label>Amount (sats)</Label>
                            <Input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="1000"
                                disabled={isProcessing || walletLoading}
                            />
                        </div>

                        <div className="flex gap-2">
                            <Button variant="outline" onClick={() => navigate(-1)} disabled={isProcessing || walletLoading}>Cancel</Button>
                            <Button
                                onClick={handleSend}
                                disabled={isProcessing || walletLoading}
                            >
                                {isProcessing || walletLoading ? "Sending..." : `Send ${defaultToken}`}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Pay;
