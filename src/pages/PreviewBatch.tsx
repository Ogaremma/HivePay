import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Send, CheckCircle2, AlertTriangle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useTransactions } from "@/context/TransactionsContext";

interface Recipient {
  address: string;
  amount: string;
  status: "valid" | "invalid" | "pending";
  error?: string;
}

const PreviewBatch = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { recipients } = location.state as { recipients: Recipient[] };

  const validRecipients = recipients.filter((r) => r.status === "valid");
  const totalAmount = validRecipients.reduce((sum, r) => sum + parseFloat(r.amount), 0);
  const networkFee = Math.ceil(validRecipients.length * 2); // ~2 sats per payment
  const satsToUSD = 0.00042;

  const { addTransaction } = useTransactions();

  const handleSend = () => {
    toast.success("Batch payment initiated!");
    try {
      const tx = {
        id: `BATCH-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        date: new Date().toISOString(),
        recipients: validRecipients.length,
        amount: totalAmount.toString(),
        status: "completed" as const,
      };
      addTransaction(tx);
    } catch (e) {
      console.error(e);
    }

    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Edit
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Preview Batch Payment</h1>
          <p className="text-muted-foreground">Review details before sending</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Batch Details */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Token</div>
                    <Badge className="text-base">⚡ Lightning Sats</Badge>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Recipients</div>
                    <div className="text-lg font-semibold">{validRecipients.length}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Total Amount</div>
                    <div className="text-lg font-semibold">
                      {totalAmount.toLocaleString()} sats
                      <div className="text-xs text-muted-foreground">
                        ≈ ${(totalAmount * satsToUSD).toFixed(2)} USD
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Network Fee</div>
                    <div className="text-lg font-semibold text-success">
                      {networkFee} sats
                      <div className="text-xs text-muted-foreground">Ultra low!</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">Total to Send</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                        {(totalAmount + networkFee).toLocaleString()} sats
                      </span>
                      <div className="text-sm text-muted-foreground">
                        ≈ ${((totalAmount + networkFee) * satsToUSD).toFixed(2)} USD
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recipients List */}
            <Card>
              <CardHeader>
                <CardTitle>Recipients ({validRecipients.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {validRecipients.map((recipient, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                        <div className="font-mono text-sm truncate">{recipient.address}</div>
                      </div>
                      <div className="font-semibold ml-4">{recipient.amount}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Confirmation Card */}
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Confirm & Send</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <div className="font-semibold mb-1">Important</div>
                      <ul className="text-muted-foreground space-y-1">
                        <li>• Transactions cannot be reversed</li>
                        <li>• Verify all addresses carefully</li>
                        <li>• Ensure sufficient balance</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Network Fee</span>
                    <span>{networkFee} sats</span>
                  </div>
                  <div className="pt-3 border-t">
                    <div className="flex justify-between font-semibold">
                      <span>You'll Send</span>
                      <div className="text-right">
                        <div>{(totalAmount + networkFee).toLocaleString()} sats</div>
                        <div className="text-xs text-muted-foreground font-normal">
                          ≈ ${((totalAmount + networkFee) * satsToUSD).toFixed(2)} USD
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Button onClick={handleSend} className="w-full shadow-glow" size="lg">
                  <Send className="w-4 h-4 mr-2" />
                  Send Batch Payment
                </Button>

                <div className="text-xs text-muted-foreground text-center">
                  By sending, you agree to our terms of service
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewBatch;
