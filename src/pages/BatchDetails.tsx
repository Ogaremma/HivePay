import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, RefreshCw, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const BatchDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const batchData = {
    id: id || "BATCH-001",
    date: "2024-01-15 14:32:15",
    status: "completed" as "completed" | "processing" | "failed",
    token: "Lightning",
    totalRecipients: 150,
    successCount: 148,
    failedCount: 2,
    totalAmount: "0.5 BTC",
    fee: "0.0005 BTC",
    recipients: [
      { address: "lnbc1pvjluezpp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdpl2pkx2ctnv5sxxmmwwd5kgetjypeh2ursdae8g", amount: "0.001", status: "success" as const },
      { address: "lnbc1pvjluezpp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdq5xysxxatsyp3k7enxv4jsxqzpu", amount: "0.002", status: "success" as const },
      { address: "lnbc1pvjluezpp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdpgvyljzfgr7ejejzjqfj", amount: "0.0015", status: "failed" as const },
      { address: "lnbc1pvjluezpp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdplq2mppv", amount: "0.003", status: "success" as const },
    ],
  };

  const handleExport = () => {
    toast.success("Exporting batch report...");
  };

  const handleRetryFailed = () => {
    toast.success("Retrying failed payments...");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Button variant="ghost" onClick={() => navigate("/dashboard")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{batchData.id}</h1>
              <p className="text-muted-foreground">{batchData.date}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              {batchData.failedCount > 0 && (
                <Button onClick={handleRetryFailed}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Retry Failed ({batchData.failedCount})
                </Button>
              )}
            </div>
          </div>

          {/* Status Banner */}
          <Card
            className={`${
              batchData.status === "completed"
                ? "border-success/50 bg-success/5"
                : batchData.status === "processing"
                ? "border-secondary/50 bg-secondary/5"
                : "border-destructive/50 bg-destructive/5"
            }`}
          >
            <CardContent className="py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {batchData.status === "completed" && (
                    <CheckCircle2 className="w-8 h-8 text-success" />
                  )}
                  {batchData.status === "processing" && <Clock className="w-8 h-8 text-secondary" />}
                  {batchData.status === "failed" && <XCircle className="w-8 h-8 text-destructive" />}
                  <div>
                    <div className="text-xl font-semibold capitalize">{batchData.status}</div>
                    <div className="text-sm text-muted-foreground">
                      {batchData.successCount} of {batchData.totalRecipients} successful
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{batchData.totalAmount}</div>
                  <div className="text-sm text-muted-foreground">Total Sent</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Timeline */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Payment Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <TimelineItem
                    status="completed"
                    title="Batch Created"
                    time="14:32:15"
                    description="Batch payment initiated with 150 recipients"
                  />
                  <TimelineItem
                    status="completed"
                    title="Addresses Validated"
                    time="14:32:18"
                    description="All addresses verified successfully"
                  />
                  <TimelineItem
                    status="completed"
                    title="Payments Processing"
                    time="14:32:20"
                    description="Broadcasting transactions to network"
                  />
                  <TimelineItem
                    status="completed"
                    title="Batch Completed"
                    time="14:32:45"
                    description="148 successful, 2 failed payments"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Recipients List */}
            <Card>
              <CardHeader>
                <CardTitle>Transaction Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {batchData.recipients.map((recipient, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        {recipient.status === "success" ? (
                          <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="font-mono text-sm truncate">{recipient.address}</div>
                          <Badge
                            variant={recipient.status === "success" ? "default" : "destructive"}
                            className="mt-1"
                          >
                            {recipient.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="font-semibold ml-4">{recipient.amount}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Summary Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Token</span>
                    <Badge>{batchData.token}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Recipients</span>
                    <span className="font-semibold">{batchData.totalRecipients}</span>
                  </div>
                  <div className="flex justify-between text-success">
                    <span>Successful</span>
                    <span className="font-semibold">{batchData.successCount}</span>
                  </div>
                  {batchData.failedCount > 0 && (
                    <div className="flex justify-between text-destructive">
                      <span>Failed</span>
                      <span className="font-semibold">{batchData.failedCount}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Amount</span>
                      <span className="font-semibold">{batchData.totalAmount}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Network Fee</span>
                    <span className="text-sm">{batchData.fee}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

const TimelineItem = ({
  status,
  title,
  time,
  description,
}: {
  status: "completed" | "processing" | "pending";
  title: string;
  time: string;
  description: string;
}) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center ${
          status === "completed" ? "bg-success text-white" : "bg-muted text-muted-foreground"
        }`}
      >
        <CheckCircle2 className="w-5 h-5" />
      </div>
      <div className="w-0.5 h-full bg-border mt-2"></div>
    </div>
    <div className="flex-1 pb-8">
      <div className="flex justify-between items-start mb-1">
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-muted-foreground">{time}</div>
      </div>
      <div className="text-sm text-muted-foreground">{description}</div>
    </div>
  </div>
);

export default BatchDetails;
