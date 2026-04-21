import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import FarmerDashboard from "./pages/FarmerDashboard";
import OperatorDashboard from "./pages/OperatorDashboard";
import Marketplace from "./pages/Marketplace";
import Transactions from "./pages/Transactions";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Payment from "./pages/Payment"
// import Unauthorized from "./pages/Unauthorized"; // Unauthorized page

// Auth and Protected Route
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute"; // Importing ProtectedRoute

// Layout
import MainLayout from "./layouts/MainLayout";

// Auth Pages
import Login from "./pages/Login"; // Login page
import Signup from "./pages/Signup"; // Signup page
import GovernmentDashboard from "./pages/GovernmentDashboard";

const queryClient = new QueryClient();

const App = () => (
  // <BrowserRouter>
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
           
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute allowedRoles={['farmer', 'operator', 'government']} />}>
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/farmer" element={<FarmerDashboard />} />
                <Route path="/operator" element={<OperatorDashboard />} />
                <Route path="/government" element={<GovernmentDashboard/>}/>
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/about" element={<About />} />
              </Route>
            </Route>

            {/* Unauthorized Page */}
            {/* <Route path="/unauthorize/d" element={<//</TooltipProvider>Unauthorized />} /> */}

            {/* Catch-all Route for 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </QueryClientProvider>
    </AuthProvider>
  // </BrowserRouter>
);

export default App;
