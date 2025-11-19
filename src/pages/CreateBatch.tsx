import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, CheckCircle2, AlertCircle, ArrowRight, History, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { useTransactions } from "@/context/TransactionsContext";

interface Recipient {
  id: string;
  address: string;
  amount: string;
  status: "valid" | "invalid" | "pending";
  error?: string;
}

interface Transaction {
  id: string;
  date: string;
  recipients: number;
  amount: string;
  status: "completed" | "pending" | "failed";
}

const CreateBatch = () => {
  const navigate = useNavigate();
  const [recipients, setRecipients] = useState<Recipient[]>([
    { id: "1", address: "", amount: "", status: "pending" }
  ]);
  const [showHistory, setShowHistory] = useState(false);
  const satsToUSD = 0.00042; // Mock exchange rate

  const { transactions: recentTransactions, addTransaction } = useTransactions();

  const validateLightningAddress = (address: string): boolean => {
    if (!address) return false;

    // Support both Lightning addresses (user@domain.com) and LNURL
    const lightningAddressRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const lnurlRegex = /^(lnurl|LNURL)[a-zA-Z0-9]+$/i;
    const lnAddressRegex = /^ln[a-z0-9]+$/i;
    // Support HivePay style addresses like username.hive.pay
    const hivePayRegex = /^[a-zA-Z0-9._-]+\.hive\.pay$/i;

    return (
      lightningAddressRegex.test(address) ||
      hivePayRegex.test(address) ||
      lnurlRegex.test(address) ||
      lnAddressRegex.test(address)
    );
  };

  const validateRecipient = (recipient: Recipient): Recipient => {
    const isValidAddress = validateLightningAddress(recipient.address);
    const isValidAmount = parseFloat(recipient.amount) > 0;

    let error = "";
    if (!isValidAddress && recipient.address) {
      error = "Invalid Lightning address — use formats like yourname.blink.sv, yourname.hive.pay, or a Lightning invoice starting with lnbc1...";
    } else if (!isValidAmount && recipient.amount) {
      error = "Amount must be greater than 0";
    }

    return {
      ...recipient,
      status: isValidAddress && isValidAmount ? "valid" : recipient.address || recipient.amount ? "invalid" : "pending",
      error: error || undefined,
    };
  };

  const handleAddRecipient = () => {
    const newRecipient: Recipient = {
      id: Date.now().toString(),
      address: "",
      amount: "",
      status: "pending",
    };
    setRecipients([...recipients, newRecipient]);
  };

  const handleRemoveRecipient = (id: string) => {
    if (recipients.length === 1) {
      toast.error("You need at least one recipient");
      return;
    }
    setRecipients(recipients.filter((r) => r.id !== id));
  };

  const handleUpdateRecipient = (id: string, field: "address" | "amount", value: string) => {
    const updated = recipients.map((r) => {
      if (r.id === id) {
        const updatedRecipient = { ...r, [field]: value };
        return validateRecipient(updatedRecipient);
      }
      return r;
    });
    setRecipients(updated);
  };

  const handlePreview = () => {
    const validRecipients = recipients.filter((r) => r.status === "valid");
    if (validRecipients.length === 0) {
      toast.error("Please add at least one valid recipient");
      return;
    }
    navigate("/preview-batch", { state: { recipients: validRecipients, token: "lightning" } });
  };

  // Send a single recipient immediately (one-off pay)
  const handleSendSingle = (recipient: Recipient) => {
    if (recipient.status !== "valid") {
      toast.error("Recipient is not valid");
      return;
    }
    try {
      const tx = {
        id: `TX-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        date: new Date().toISOString(),
        recipients: 1,
        amount: recipient.amount || "0",
        status: "completed" as const,
      };
      addTransaction(tx);
      toast.success(`Sent ${tx.amount} sats to ${recipient.address}`);
    } catch (e) {
      console.error(e);
      toast.error("Failed to send payment");
    }
  };

  const validCount = recipients.filter((r) => r.status === "valid").length;
  const invalidCount = recipients.filter((r) => r.status === "invalid").length;
  const totalSats = recipients
    .filter((r) => r.status === "valid")
    .reduce((sum, r) => sum + parseFloat(r.amount || "0"), 0);
  const totalUSD = totalSats * satsToUSD;
  const networkFee = Math.ceil(validCount * 2); // ~2 sats per payment (Lightning is cheap!)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
              <Zap className="w-10 h-10 text-primary animate-pulse-slow" />
              Lightning Batch Payment
            </h1>
            <p className="text-muted-foreground">Send sats to multiple recipients instantly</p>
          </div>
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowHistory(!showHistory)}
            className="gap-2"
          >
            <History className="w-5 h-5" />
            {showHistory ? "Hide" : "Show"} History
          </Button>
        </div>

        {/* Transaction History */}
        {showHistory && (
          <Card className="mb-6 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Badge
                        variant={
                          tx.status === "completed"
                            ? "default"
                            : tx.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {tx.status}
                      </Badge>
                      <div>
                        <div className="font-medium">{tx.recipients} recipients</div>
                        <div className="text-sm text-muted-foreground">{tx.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{parseInt(tx.amount).toLocaleString()} sats</div>
                      <div className="text-sm text-muted-foreground">
                        ≈ ${(parseInt(tx.amount) * satsToUSD).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Section - Recipients Table */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Add Recipients</CardTitle>
                  <Button onClick={handleAddRecipient} size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Row
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="text-left p-3 text-sm font-medium text-muted-foreground">
                            Lightning Address
                          </th>
                          <th className="text-left p-3 text-sm font-medium text-muted-foreground w-32">
                            Amount (sats)
                          </th>
                          <th className="text-left p-3 text-sm font-medium text-muted-foreground w-24">
                            Status
                          </th>
                          <th className="w-12"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {recipients.map((recipient) => (
                          <tr
                            key={recipient.id}
                            className={`${recipient.status === "valid"
                              ? "bg-success/5"
                              : recipient.status === "invalid"
                                ? "bg-destructive/5"
                                : ""
                              }`}
                          >
                            <td className="p-3">
                              <Input
                                value={recipient.address}
                                onChange={(e) =>
                                  handleUpdateRecipient(recipient.id, "address", e.target.value)
                                }
                                placeholder="yourname.blink.sv or yourname.hive.pay or lnbc1..."
                                className={`${recipient.error ? "border-destructive" : ""
                                  } bg-background`}
                              />
                              {recipient.error && (
                                <div className="text-xs text-destructive mt-1">{recipient.error}</div>
                              )}
                            </td>
                            <td className="p-3">
                              <Input
                                type="number"
                                value={recipient.amount}
                                onChange={(e) =>
                                  handleUpdateRecipient(recipient.id, "amount", e.target.value)
                                }
                                placeholder="1000"
                                className="bg-background"
                              />
                            </td>
                            <td className="p-3">
                              {recipient.status === "valid" && (
                                <CheckCircle2 className="w-5 h-5 text-success" />
                              )}
                              {recipient.status === "invalid" && (
                                <AlertCircle className="w-5 h-5 text-destructive" />
                              )}
                              {recipient.status === "pending" && (
                                <div className="w-5 h-5 rounded-full border-2 border-muted" />
                              )}
                            </td>
                            <td className="p-3">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveRecipient(recipient.id)}
                                className="hover:bg-destructive/10 hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                              {recipient.status === "valid" && (
                                <Button
                                  size="sm"
                                  onClick={() => handleSendSingle(recipient)}
                                  className="ml-2"
                                >
                                  Send
                                </Button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground p-4 bg-muted/30 rounded-lg">
                    <Zap className="w-4 h-4 text-primary" />
                    <span>
                      Lightning addresses supported: username@domain.com or username.hive.pay (e.g., yourname.blink.sv, yourname.hive.pay) — also accepts long invoices starting with <code className="text-xs bg-background px-1 rounded">lnbc1...</code>
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Section - Summary */}
          <div className="space-y-6">
            <Card className="sticky top-6 border-primary/20 shadow-glow">
              <CardHeader>
                <CardTitle>Batch Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                    <span className="text-muted-foreground">Total Recipients</span>
                    <span className="font-bold text-lg">{recipients.length}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-success flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Valid
                      </span>
                      <span className="font-semibold text-success">{validCount}</span>
                    </div>
                    {invalidCount > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-destructive flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          Invalid
                        </span>
                        <span className="font-semibold text-destructive">{invalidCount}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total Amount</span>
                      <div className="text-right">
                        <div className="font-bold text-xl gradient-primary bg-clip-text text-transparent">
                          {totalSats.toLocaleString()} sats
                        </div>
                        <div className="text-sm text-muted-foreground">
                          ≈ ${totalUSD.toFixed(2)} USD
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary" />
                        Network Fee
                      </span>
                      <div className="text-right">
                        <div className="font-semibold">{networkFee} sats</div>
                        <div className="text-xs text-success">Ultra low!</div>
                      </div>
                    </div>

                    <div className="pt-3 border-t bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">You'll Send</span>
                        <div className="text-right">
                          <div className="font-bold text-lg">
                            {(totalSats + networkFee).toLocaleString()} sats
                          </div>
                          <div className="text-sm text-muted-foreground">
                            ≈ ${((totalSats + networkFee) * satsToUSD).toFixed(2)} USD
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handlePreview}
                  className="w-full shadow-glow"
                  size="lg"
                  disabled={validCount === 0}
                >
                  Preview Batch
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="text-xs text-center text-muted-foreground">
                  Lightning Network • Instant • Minimal Fees
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateBatch;
