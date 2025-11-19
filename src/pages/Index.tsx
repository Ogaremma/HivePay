import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Globe, TrendingUp, ArrowDownToLine, User } from "lucide-react";
import { Link } from "react-router-dom";
import { DepositModal } from "@/components/DepositModal";
import { HivePayAddressModal } from "@/components/HivePayAddressModal";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 md:py-32">
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Zap className="w-4 h-4" />
                Lightning Fast Payments
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight max-w-3xl mx-auto">
              <span className="block">Instant Bulk Payouts in</span>
              <span className="block">
                Sats & Stablecoins
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Send payments to hundreds or thousands of people at once using Bitcoin Lightning, on-chain, and stablecoins. Perfect for events, communities, and reward programs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link to="/dashboard">
                <Button size="lg" className="text-lg px-8 shadow-glow">
                  Start Sending
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <DepositModal
                walletName="Lightning"
                walletSymbol="Sats"
                triggerButton={
                  <Button size="lg" variant="outline" className="text-lg px-8">
                    <ArrowDownToLine className="w-5 h-5 mr-2" />
                    Deposit Sats
                  </Button>
                }
              />
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  View Demo
                </Button>
              </Link>
            </div>

            <div className="pt-8 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success"></div>
                Lightning Network
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                Bitcoin On-Chain
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary"></div>
                Stable Sats
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Use HivePay?
            </h2>
            <p className="text-lg text-muted-foreground">
              The most powerful way to send mass payments globally
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Lightning Fast"
              description="Send payments in seconds, not hours or days"
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Secure & Validated"
              description="Automatic address validation prevents costly errors"
            />
            <FeatureCard
              icon={<Globe className="w-8 h-8" />}
              title="Global Reach"
              description="Send to anyone, anywhere, without borders"
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Low Fees"
              description="Smart batching reduces transaction costs"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Upload → Validate → Send → Done
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <StepCard
              number="1"
              title="Upload Recipients"
              description="Import addresses via CSV or paste directly"
            />
            <StepCard
              number="2"
              title="Validate Addresses"
              description="Automatic validation for all wallet types"
            />
            <StepCard
              number="3"
              title="Choose Token"
              description="Select Lightning, BTC, or Stable Sats"
            />
            <StepCard
              number="4"
              title="Send Batch"
              description="One click sends to everyone instantly"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to streamline your payouts?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of organizations using HivePay for instant, global payments
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/dashboard">
              <Button size="lg" className="text-lg px-8 shadow-glow">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <HivePayAddressModal
              triggerButton={
                <Button size="lg" variant="outline" className="text-lg px-8">
                  <User className="w-5 h-5 mr-2" />
                  Get HivePay Address
                </Button>
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-shadow">
    <div className="text-primary mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const StepCard = ({ number, title, description }: { number: string; title: string; description: string }) => (
  <div className="text-center">
    <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-glow">
      {number}
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

export default Index;
