import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Plus, TrendingUp, Users, Zap, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useTransactions } from "@/context/TransactionsContext";

interface Batch {
  id: string;
  date: string;
  recipients: number;
  amount: string;
  token: string;
  status: "completed" | "processing" | "failed";
  successCount: number;
  failedCount: number;
}

const Dashboard = () => {
  const { transactions: txs } = useTransactions();

  // Map transactions to batch format for display
  const batches = txs.map((tx, idx) => ({
    id: tx.id,
    date: new Date(tx.date).toLocaleDateString(),
    recipients: tx.recipients,
    amount: `${parseInt(tx.amount).toLocaleString()} sats`,
    token: "Lightning",
    status: tx.status === "completed" ? ("completed" as const) : ("processing" as const),
    successCount: tx.recipients,
    failedCount: 0,
  }));

  const stats = [
    {
      title: "Total Batches",
      value: "24",
      change: "+12%",
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      title: "Recipients Paid",
      value: "3,847",
      change: "+23%",
      icon: <Users className="w-5 h-5" />,
    },
    {
      title: "Success Rate",
      value: "98.4%",
      change: "+2.1%",
      icon: <CheckCircle2 className="w-5 h-5" />,
    },
    {
      title: "Avg. Speed",
      value: "2.3s",
      change: "-0.5s",
      icon: <Zap className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Manage your batch payments</p>
          </div>
          <Link to="/create-batch">
            <Button size="lg" className="shadow-glow">
              <Plus className="w-5 h-5 mr-2" />
              Create Batch Payment
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className="text-primary">{stat.icon}</div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <p className="text-xs text-success">{stat.change} from last month</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Batches */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Batch Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {batches.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No batch payments created yet. Create a new batch to get started!</p>
                </div>
              ) : (
                batches.map((batch) => (
                  <div
                    key={batch.id}
                    className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start gap-4 mb-4 md:mb-0">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${batch.status === "completed"
                            ? "bg-success/10 text-success"
                            : batch.status === "processing"
                              ? "bg-secondary/10 text-secondary"
                              : "bg-destructive/10 text-destructive"
                          }`}
                      >
                        {batch.status === "completed" && <CheckCircle2 className="w-6 h-6" />}
                        {batch.status === "processing" && <Clock className="w-6 h-6" />}
                      </div>
                      <div>
                        <div className="font-semibold mb-1">{batch.id}</div>
                        <div className="text-sm text-muted-foreground">
                          {batch.recipients} recipients • {batch.amount} • {batch.token}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">{batch.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-sm">
                        <div className="text-success flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          {batch.successCount} success
                        </div>
                        {batch.failedCount > 0 && (
                          <div className="text-destructive flex items-center gap-1 mt-1">
                            <XCircle className="w-4 h-4" />
                            {batch.failedCount} failed
                          </div>
                        )}
                      </div>
                      <Link to={`/batch/${batch.id}`}>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
