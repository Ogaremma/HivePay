import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { TransactionsProvider } from "@/context/TransactionsContext";
import Dashboard from "./pages/Dashboard";
import CreateBatch from "./pages/CreateBatch";
import PreviewBatch from "./pages/PreviewBatch";
import BatchDetails from "./pages/BatchDetails";
import Pay from "./pages/Pay";
import Wallet from "./pages/Wallet";
import API from "./pages/API";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <TransactionsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-batch" element={<CreateBatch />} />
            <Route path="/preview-batch" element={<PreviewBatch />} />
            <Route path="/batch/:id" element={<BatchDetails />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/api" element={<API />} />
            <Route path="/pay" element={<Pay />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TransactionsProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
