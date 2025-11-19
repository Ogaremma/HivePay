import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Copy, CheckCircle2, AlertCircle, Loader2, QrCode } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface DepositModalProps {
    walletName: string;
    walletSymbol: string;
    triggerButton: React.ReactNode;
}

// Generate a mock Lightning address for demo purposes
const generateLightningAddress = (): string => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let address = "lnbc";

    // Add amount (1-999m for satoshis)
    const amounts = ["50", "100", "250", "500", "1000"];
    address += amounts[Math.floor(Math.random() * amounts.length)];
    address += "m"; // millisat

    // Add random invoice code
    for (let i = 0; i < 120; i++) {
        address += chars[Math.floor(Math.random() * chars.length)];
    }

    return address;
};

export const DepositModal = ({ walletName, walletSymbol, triggerButton }: DepositModalProps) => {
    const [open, setOpen] = useState(false);
    const [generatedAddress, setGeneratedAddress] = useState<string>("");
    const [depositStatus, setDepositStatus] = useState<"idle" | "waiting" | "received" | "confirmed">("idle");
    const [waitingTime, setWaitingTime] = useState(0);

    // Generate address when modal opens
    useEffect(() => {
        if (open && !generatedAddress) {
            const newAddress = generateLightningAddress();
            setGeneratedAddress(newAddress);
            setDepositStatus("idle");
        }
    }, [open, generatedAddress]);

    // Simulate waiting for deposit
    const handleWaitForDeposit = async () => {
        setDepositStatus("waiting");
        setWaitingTime(0);

        // Simulate different waiting times (3-8 seconds)
        const totalTime = Math.floor(Math.random() * 5000) + 3000;
        const startTime = Date.now();

        const interval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            setWaitingTime(Math.floor(elapsed / 1000));

            if (elapsed >= totalTime) {
                clearInterval(interval);
                setDepositStatus("received");
                toast.success("Sats received! Processing...");

                // Then confirm after 2 seconds
                setTimeout(() => {
                    setDepositStatus("confirmed");
                    toast.success("Deposit confirmed! Sats added to your wallet.");
                }, 2000);
            }
        }, 100);
    };

    const resetModal = () => {
        setGeneratedAddress("");
        setDepositStatus("idle");
        setWaitingTime(0);
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{triggerButton}</DialogTrigger>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle>Deposit to Your {walletName} Wallet</DialogTitle>
                    <DialogDescription>
                        Receive {walletSymbol} at your HivePay Lightning address, then use it for bulk payments
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Generated Lightning Address Display */}
                    {generatedAddress && (
                        <Card className="border-primary/50 bg-primary/5">
                            <CardContent className="pt-6 space-y-4">
                                <div>
                                    <Label className="text-xs font-semibold text-muted-foreground mb-2 block">
                                        Your HivePay Lightning Address
                                    </Label>
                                    <p className="text-xs text-muted-foreground mb-3">
                                        Send {walletSymbol} to this address from any Lightning wallet
                                    </p>
                                    <div className="bg-background p-4 rounded-lg border border-primary/20">
                                        <code className="text-xs font-mono break-all text-primary leading-relaxed">
                                            {generatedAddress}
                                        </code>
                                    </div>
                                </div>

                                <Button
                                    onClick={() => {
                                        navigator.clipboard.writeText(generatedAddress);
                                        toast.success("Address copied to clipboard!");
                                    }}
                                    className="w-full"
                                    variant="outline"
                                >
                                    <Copy className="w-4 h-4 mr-2" />
                                    Copy Address
                                </Button>

                                {/* QR Code placeholder */}
                                <div className="bg-muted p-4 rounded-lg flex flex-col items-center gap-2">
                                    <QrCode className="w-12 h-12 text-muted-foreground" />
                                    <p className="text-xs text-muted-foreground">QR Code (Coming Soon)</p>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Status: Idle - Ready to receive */}
                    {depositStatus === "idle" && (
                        <Card className="border-success/50 bg-success/5">
                            <CardContent className="pt-6 space-y-3">
                                <div className="flex gap-3">
                                    <div className="w-3 h-3 rounded-full bg-success flex-shrink-0 mt-1.5"></div>
                                    <div>
                                        <p className="text-sm font-semibold text-success">Ready to receive {walletSymbol}</p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Send any amount to the address above using any Lightning wallet
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Status: Waiting - Listening for payment */}
                    {depositStatus === "waiting" && (
                        <Card className="border-secondary/50 bg-secondary/5">
                            <CardContent className="pt-6 space-y-3">
                                <div className="flex gap-3">
                                    <Loader2 className="w-5 h-5 text-secondary animate-spin flex-shrink-0" />
                                    <div>
                                        <p className="text-sm font-semibold text-secondary">Waiting for payment...</p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {waitingTime}s - Listening for incoming {walletSymbol}
                                        </p>
                                        <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                                            <div
                                                className="bg-secondary h-1.5 rounded-full transition-all"
                                                style={{ width: `${Math.min((waitingTime / 10) * 100, 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Status: Received - Payment detected */}
                    {depositStatus === "received" && (
                        <Card className="border-primary/50 bg-primary/5">
                            <CardContent className="pt-6 space-y-3">
                                <div className="flex gap-3">
                                    <Loader2 className="w-5 h-5 text-primary animate-spin flex-shrink-0" />
                                    <div>
                                        <p className="text-sm font-semibold text-primary">Payment received!</p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Processing and confirming your deposit...
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Status: Confirmed - Payment added to wallet */}
                    {depositStatus === "confirmed" && (
                        <Card className="border-success/50 bg-success/5">
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex gap-3 mb-3">
                                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-success mb-1">Deposit Complete!</p>
                                        <p className="text-xs text-muted-foreground">
                                            Your {walletSymbol} has been added to your {walletName} wallet
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-muted p-3 rounded space-y-2">
                                    <p className="text-xs font-semibold">Next Steps:</p>
                                    <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                                        <li>Go to Dashboard</li>
                                        <li>Create a batch payment</li>
                                        <li>Send to multiple recipients at once</li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                        <Button
                            variant="outline"
                            onClick={resetModal}
                            className="flex-1"
                        >
                            {depositStatus === "confirmed" ? "Done" : "Close"}
                        </Button>
                        {(depositStatus === "idle" || depositStatus === "received") && (
                            <Button
                                onClick={handleWaitForDeposit}
                                disabled={depositStatus === "waiting"}
                                className="flex-1"
                            >
                                {depositStatus === "waiting" ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Listening...
                                    </>
                                ) : (
                                    "Confirm Received"
                                )}
                            </Button>
                        )}
                        {depositStatus === "confirmed" && (
                            <Button
                                onClick={() => {
                                    resetModal();
                                    // In production, would navigate to dashboard
                                }}
                                className="flex-1"
                            >
                                Continue to Dashboard
                            </Button>
                        )}
                    </div>

                    {/* Info Box */}
                    <div className="bg-muted/50 p-3 rounded-lg text-xs text-muted-foreground space-y-2">
                        <p>
                            <strong>ℹ️ How it works:</strong>
                        </p>
                        <ol className="list-decimal list-inside space-y-1">
                            <li>Copy your HivePay Lightning address</li>
                            <li>Open your Lightning wallet (Blue Wallet, Muun, etc.)</li>
                            <li>Send sats to this address</li>
                            <li>Check back here when done</li>
                            <li>Once confirmed, use the sats for bulk payments</li>
                        </ol>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default DepositModal;
