import React from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@workspace/replit-auth-web";

// Layout & Pages
import { Layout } from "@/components/Layout";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import ScanNew from "@/pages/ScanNew";
import ScanResult from "@/pages/ScanResult";
import History from "@/pages/History";
import DiseasesList from "@/pages/DiseasesList";
import DiseaseDetail from "@/pages/DiseaseDetail";
import AlertsList from "@/pages/AlertsList";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Landing />;
  }

  return (
    <Layout>
      <Component />
    </Layout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/scan" component={() => <ProtectedRoute component={ScanNew} />} />
      <Route path="/scans/:id" component={() => <ProtectedRoute component={ScanResult} />} />
      <Route path="/history" component={() => <ProtectedRoute component={History} />} />
      <Route path="/diseases" component={() => <ProtectedRoute component={DiseasesList} />} />
      <Route path="/diseases/:id" component={() => <ProtectedRoute component={DiseaseDetail} />} />
      <Route path="/alerts" component={() => <ProtectedRoute component={AlertsList} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
