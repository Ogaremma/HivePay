import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ArrowDownToLine, ArrowUpFromLine, Zap, Bitcoin, DollarSign, TrendingUp, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { DepositModal } from "@/components/DepositModal";
import { useTransactions } from "@/context/TransactionsContext";
import { useNavigate } from "react-router-dom";
import { useBitcoinWallet } from "@/hooks/use-bitcoin-wallet";

const Wallet = () => {
  const navigate = useNavigate();
  const { transactions: txs } = useTransactions();
  const { balance: bitcoinSats, isLoading: walletLoading } = useBitcoinWallet();

  // Convert satoshis to BTC
  const bitcoinBalance = (bitcoinSats / 100000000).toFixed(8);

  const wallets = [
    { id: "lightning", name: "Lightning", balance: "0.5234", symbol: "Sats", icon: <Zap className="w-5 h-5" />, color: "text-accent" },
    { id: "bitcoin", name: "Bitcoin", balance: bitcoinBalance, symbol: "BTC", icon: <Bitcoin className="w-5 h-5" />, color: "text-primary" },
  ];

  const transactions = txs.map((t) => ({
    id: t.id,
    type: "sent",
    amount: `${parseInt(t.amount).toLocaleString()} sats`,
    token: "Lightning",
    date: new Date(t.date).toLocaleString(),
    status: t.status,
  }));

  const totalValueUSD = 65420.50;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Wallet</h1>
          <p className="text-muted-foreground">Manage your digital assets</p>
        </div>

        {/* Total Balance */}
        <Card className="mb-8 gradient-hero text-white">
          <CardContent className="py-8">
            <div className="text-center">
              <div className="text-sm opacity-90 mb-2">Total Balance (USD)</div>
              <div className="text-5xl font-bold mb-4">${totalValueUSD.toLocaleString()}</div>
              <div className="flex items-center justify-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>+12.5% this month</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Wallets Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {wallets.map((wallet) => (
            <Card key={wallet.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className={wallet.color}>{wallet.icon}</div>
                <Badge variant="outline">{wallet.name}</Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-1 flex items-center gap-2">
                  {wallet.id === "bitcoin" && walletLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    wallet.balance
                  )}
                </div>
                <div className="text-sm text-muted-foreground">{wallet.symbol}</div>
                <div className="flex gap-2 mt-4">
                  <DepositModal
                    walletName={wallet.name}
                    walletSymbol={wallet.symbol}
                    triggerButton={
                      <Button size="sm" variant="outline" className="flex-1">
                        <ArrowDownToLine className="w-3 h-3 mr-1" />
                        Deposit
                      </Button>
                    }
                  />
                  <Button size="sm" className="flex-1" onClick={() => navigate(`/pay?token=${wallet.id}`)}>
                    <ArrowUpFromLine className="w-3 h-3 mr-1" />
                    Send
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="sent">Sent</TabsTrigger>
                <TabsTrigger value="received">Received</TabsTrigger>
              </TabsList>
              <TabsContent value="all" className="space-y-3">
                {transactions.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No transactions yet. Start by sending a payment or creating a batch!</p>
                  </div>
                ) : (
                  transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === "sent" ? "bg-destructive/10" : "bg-success/10"
                            }`}
                        >
                          {tx.type === "sent" ? (
                            <ArrowUpFromLine className="w-5 h-5 text-destructive" />
                          ) : (
                            <ArrowDownToLine className="w-5 h-5 text-success" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold capitalize">{tx.type}</div>
                          <div className="text-sm text-muted-foreground">{tx.token}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`font-semibold ${tx.type === "sent" ? "text-destructive" : "text-success"
                            }`}
                        >
                          {tx.type === "sent" ? "-" : "+"}{tx.amount}
                        </div>
                        <div className="text-sm text-muted-foreground">{tx.date}</div>
                      </div>
                    </div>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Wallet;
