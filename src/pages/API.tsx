import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Copy, Plus, Eye, EyeOff, Code, Webhook } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const API = () => {
  const [apiKeys] = useState([
    { id: "1", name: "Production Key", key: "sk_live_xxxxxxxxxxxxxxxxxxxxx", created: "2024-01-10", lastUsed: "2024-01-15" },
    { id: "2", name: "Development Key", key: "sk_test_xxxxxxxxxxxxxxxxxxxxx", created: "2024-01-05", lastUsed: "2024-01-14" },
  ]);

  const [showKey, setShowKey] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">API & Developers</h1>
          <p className="text-muted-foreground">Integrate HivePay into your application</p>
        </div>

        <Tabs defaultValue="keys" className="space-y-6">
          <TabsList>
            <TabsTrigger value="keys">API Keys</TabsTrigger>
            <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
            <TabsTrigger value="docs">Documentation</TabsTrigger>
          </TabsList>

          <TabsContent value="keys" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Your API Keys</CardTitle>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Generate New Key
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {apiKeys.map((apiKey) => (
                    <div
                      key={apiKey.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border"
                    >
                      <div className="flex-1">
                        <div className="font-semibold mb-1">{apiKey.name}</div>
                        <div className="flex items-center gap-2">
                          <code className="text-sm bg-muted px-2 py-1 rounded font-mono">
                            {showKey === apiKey.id ? apiKey.key : "••••••••••••••••••••••••"}
                          </code>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setShowKey(showKey === apiKey.id ? null : apiKey.id)}
                          >
                            {showKey === apiKey.id ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(apiKey.key)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="text-sm text-muted-foreground mt-2">
                          Created: {apiKey.created} • Last used: {apiKey.lastUsed}
                        </div>
                      </div>
                      <Button variant="destructive" size="sm">
                        Revoke
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Usage This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-2xl font-bold">1,247</div>
                    <div className="text-sm text-muted-foreground">Total Requests</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">98.9%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">42ms</div>
                    <div className="text-sm text-muted-foreground">Avg. Response</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="webhooks" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Webhook Endpoints</CardTitle>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Endpoint
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-semibold">Production Webhook</div>
                      <Badge variant="outline" className="bg-success/10 text-success">
                        <Webhook className="w-3 h-3 mr-1" />
                        Active
                      </Badge>
                    </div>
                    <code className="text-sm bg-muted px-2 py-1 rounded block mb-2">
                      https://api.yourapp.com/webhooks/hivepay
                    </code>
                    <div className="text-sm text-muted-foreground">
                      Events: batch.created, batch.completed, payment.success, payment.failed
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <Label>Test Webhook</Label>
                  <div className="flex gap-2 mt-2">
                    <Input placeholder="Enter webhook URL" />
                    <Button>Send Test</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="docs" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Start</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="font-semibold mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4" />
                    1. Initialize the Client
                  </div>
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                    <code className="text-sm">{`import HivePay from '@hivepay/sdk';

const client = new HivePay({
  apiKey: 'your_api_key_here'
});`}</code>
                  </pre>
                </div>

                <div>
                  <div className="font-semibold mb-2">2. Create a Batch Payment</div>
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                    <code className="text-sm">{`const batch = await client.batches.create({
  token: 'lightning',
  recipients: [
    { address: 'lnbc...', amount: '0.001' },
    { address: 'lnbc...', amount: '0.002' }
  ]
});`}</code>
                  </pre>
                </div>

                <div>
                  <div className="font-semibold mb-2">3. Execute the Batch</div>
                  <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
                    <code className="text-sm">{`const result = await client.batches.execute(batch.id);
console.log(result);
// { status: 'completed', successCount: 2, failedCount: 0 }`}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Endpoints</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <EndpointDoc
                    method="POST"
                    endpoint="/api/batches"
                    description="Create a new batch payment"
                  />
                  <EndpointDoc
                    method="POST"
                    endpoint="/api/batches/:id/execute"
                    description="Execute a batch payment"
                  />
                  <EndpointDoc
                    method="GET"
                    endpoint="/api/batches/:id"
                    description="Get batch details"
                  />
                  <EndpointDoc
                    method="POST"
                    endpoint="/api/validate"
                    description="Validate wallet addresses"
                  />
                  <EndpointDoc
                    method="GET"
                    endpoint="/api/wallet/balance"
                    description="Get wallet balances"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

const EndpointDoc = ({ method, endpoint, description }: { method: string; endpoint: string; description: string }) => (
  <div className="flex items-center gap-4 p-3 rounded-lg border border-border">
    <Badge variant={method === "POST" ? "default" : "secondary"}>{method}</Badge>
    <code className="flex-1 text-sm font-mono">{endpoint}</code>
    <div className="text-sm text-muted-foreground">{description}</div>
  </div>
);

export default API;
