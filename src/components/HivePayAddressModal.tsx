import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Copy, CheckCircle2, AlertCircle, Loader2, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface HivePayAddressModalProps {
    triggerButton: React.ReactNode;
}

// Username validation regex - alphanumeric and hyphens
const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,30}$/;

// Lightning address validation regex (invoice)
const LIGHTNING_ADDRESS_REGEX = /^lnbc[0-9a-zA-Z]+$/i;
// Lightning address (email-style) and HivePay address formats
const LIGHTNING_EMAIL_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const HIVEPAY_ADDRESS_REGEX = /^[a-zA-Z0-9._-]+\.hive\.pay$/i;

interface AddressValidation {
    valid: boolean;
    error?: string;
}

const validateUsername = (username: string): AddressValidation => {
    if (!username.trim()) {
        return { valid: false, error: "Username is required" };
    }

    if (username.length < 3) {
        return { valid: false, error: "Username must be at least 3 characters" };
    }

    if (username.length > 30) {
        return { valid: false, error: "Username must be 30 characters or less" };
    }

    if (!USERNAME_REGEX.test(username)) {
        return { valid: false, error: "Username can only contain letters, numbers, hyphens, and underscores" };
    }

    return { valid: true };
};

const validateLightningAddress = (address: string): AddressValidation => {
    if (!address.trim()) {
        return { valid: false, error: "Lightning address is required" };
    }

    const addr = address.trim();

    // If it looks like an invoice (starts with lnbc), validate invoice pattern
    if (addr.toLowerCase().startsWith("lnbc")) {
        if (!LIGHTNING_ADDRESS_REGEX.test(addr)) {
            return { valid: false, error: "Invalid Lightning invoice (must start with lnbc and be a valid invoice)" };
        }
        return { valid: true };
    }

    // Accept email-style lightning addresses (user@domain.com)
    if (LIGHTNING_EMAIL_REGEX.test(addr)) {
        return { valid: true };
    }

    // Accept hive.pay addresses like yourname.hive.pay
    if (HIVEPAY_ADDRESS_REGEX.test(addr)) {
        return { valid: true };
    }

    return { valid: false, error: "Invalid Lightning address — use yourname.blink.sv, yourname.hive.pay, or paste a full lnbc invoice" };
};

export const HivePayAddressModal = ({ triggerButton }: HivePayAddressModalProps) => {
    const [open, setOpen] = useState(false);
    const [username, setUsername] = useState("");
    const [lightningAddress, setLightningAddress] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [registrationStatus, setRegistrationStatus] = useState<"idle" | "validating" | "processing" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [successData, setSuccessData] = useState<{ username: string; address: string; txId: string } | null>(null);

    // Convert username to HivePay address (from blink.sv format to hive.pay)
    const convertToHivePayAddress = (name: string): string => {
        return `${name}.hive.pay`;
    };

    const handleRegister = async () => {
        // Reset previous states
        setErrorMessage("");
        setSuccessData(null);

        // Validate username
        const usernameValidation = validateUsername(username);
        if (!usernameValidation.valid) {
            setErrorMessage(usernameValidation.error || "Invalid username");
            return;
        }

        // Validate Lightning address
        const addressValidation = validateLightningAddress(lightningAddress);
        if (!addressValidation.valid) {
            setErrorMessage(addressValidation.error || "Invalid Lightning address");
            return;
        }

        // Start processing
        setIsProcessing(true);
        setRegistrationStatus("validating");

        try {
            // Simulate validation delay
            await new Promise((resolve) => setTimeout(resolve, 1500));
            setRegistrationStatus("processing");

            // Simulate processing delay
            await new Promise((resolve) => setTimeout(resolve, 2000));

            // Generate transaction ID
            const txId = `REG-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
            const hivePayAddress = convertToHivePayAddress(username);

            setSuccessData({
                username,
                address: hivePayAddress,
                txId,
            });
            setRegistrationStatus("success");

            toast.success(`HivePay address ${hivePayAddress} registered successfully!`);

            // Reset form after success
            setTimeout(() => {
                setUsername("");
                setLightningAddress("");
                setRegistrationStatus("idle");
                setOpen(false);
            }, 3000);
        } catch (error) {
            setRegistrationStatus("error");
            const errorMsg = error instanceof Error ? error.message : "Registration failed";
            setErrorMessage(errorMsg);
            toast.error(errorMsg);
        } finally {
            setIsProcessing(false);
        }
    };

    const copyToClipboard = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        toast.success(`Copied ${label} to clipboard`);
    };

    const hivePayPreview = username ? convertToHivePayAddress(username) : "yourname.hive.pay";

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{triggerButton}</DialogTrigger>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <User className="w-5 h-5" />
                        Create Your HivePay Address
                    </DialogTitle>
                    <DialogDescription>
                        Set up your unique HivePay address and link it to your Lightning wallet
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                    {/* Username Input */}
                    <div className="space-y-2">
                        <Label htmlFor="username">Choose Your Username</Label>
                        <Input
                            id="username"
                            placeholder="yourname"
                            value={username}
                            onChange={(e) => setUsername(e.target.value.toLowerCase())}
                            disabled={isProcessing}
                            maxLength={30}
                            className="font-semibold"
                        />
                        <p className="text-xs text-muted-foreground">
                            3-30 characters. Letters, numbers, hyphens, and underscores only.
                        </p>
                    </div>

                    {/* HivePay Address Preview */}
                    {username && (
                        <Card className="border-primary/30 bg-primary/5">
                            <CardContent className="pt-6">
                                <div className="space-y-2">
                                    <Label className="text-xs font-semibold text-muted-foreground">
                                        Your HivePay Address
                                    </Label>
                                    <div className="flex gap-2">
                                        <code className="flex-1 text-lg font-bold text-primary bg-background px-3 py-2 rounded border border-primary/20">
                                            {hivePayPreview}
                                        </code>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => copyToClipboard(hivePayPreview, "HivePay address")}
                                            className="px-3"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Lightning Address Input */}
                    <div className="space-y-2">
                        <Label htmlFor="lightning-address">Lightning Invoice Address</Label>
                        <Input
                            id="lightning-address"
                            placeholder="lnbc1p5304aypp58v8rn090ng0rte88tqp7tykzknwf7gu3kvdnv7msr293rwunvd7..."
                            value={lightningAddress}
                            onChange={(e) => setLightningAddress(e.target.value)}
                            disabled={isProcessing}
                            className="font-mono text-xs"
                        />
                        <p className="text-xs text-muted-foreground">
                            Paste your full Lightning invoice (lnbc format) here
                        </p>
                    </div>

                    {/* Status Messages */}
                    {errorMessage && (
                        <Card className="border-destructive/50 bg-destructive/5">
                            <CardContent className="pt-6 flex gap-3">
                                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                                <p className="text-sm text-destructive">{errorMessage}</p>
                            </CardContent>
                        </Card>
                    )}

                    {registrationStatus === "validating" && (
                        <Card className="border-secondary/50 bg-secondary/5">
                            <CardContent className="pt-6 flex gap-3">
                                <Loader2 className="w-5 h-5 text-secondary animate-spin flex-shrink-0" />
                                <p className="text-sm text-secondary">Validating your information...</p>
                            </CardContent>
                        </Card>
                    )}

                    {registrationStatus === "processing" && (
                        <Card className="border-primary/50 bg-primary/5">
                            <CardContent className="pt-6 flex gap-3">
                                <Loader2 className="w-5 h-5 text-primary animate-spin flex-shrink-0" />
                                <p className="text-sm text-primary">Creating your HivePay address...</p>
                            </CardContent>
                        </Card>
                    )}

                    {registrationStatus === "success" && successData && (
                        <Card className="border-success/50 bg-success/5">
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-success mb-3">Address Created Successfully!</p>

                                        {/* HivePay Address */}
                                        <div className="space-y-1 mb-3">
                                            <p className="text-xs text-muted-foreground font-medium">HivePay Address:</p>
                                            <div className="flex gap-2">
                                                <code className="text-sm bg-muted px-2 py-1 rounded flex-1 truncate font-semibold">
                                                    {successData.address}
                                                </code>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => copyToClipboard(successData.address, "HivePay address")}
                                                    className="h-auto p-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Transaction ID */}
                                        <div className="space-y-1">
                                            <p className="text-xs text-muted-foreground font-medium">Transaction ID:</p>
                                            <div className="flex gap-2">
                                                <code className="text-xs bg-muted px-2 py-1 rounded flex-1 truncate font-mono">
                                                    {successData.txId}
                                                </code>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => copyToClipboard(successData.txId, "Transaction ID")}
                                                    className="h-auto p-1"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <Button
                            variant="outline"
                            onClick={() => setOpen(false)}
                            disabled={isProcessing}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleRegister}
                            disabled={isProcessing || !username || !lightningAddress}
                            className="flex-1"
                        >
                            {isProcessing ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                "Create Address"
                            )}
                        </Button>
                    </div>

                    {/* Info Box */}
                    <div className="bg-muted/50 p-3 rounded-lg text-xs text-muted-foreground space-y-2">
                        <p>
                            <strong>What is a HivePay Address?</strong>
                        </p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>Your unique identifier on HivePay (replaces blink.sv format)</li>
                            <li>Format: <code className="text-xs bg-background px-1 rounded">yourname.hive.pay</code></li>
                            <li>Linked to your Lightning wallet for instant payments</li>
                            <li>Share it with others to receive sats instantly</li>
                        </ul>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default HivePayAddressModal;
