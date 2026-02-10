import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import ProductCreate from "./pages/ProductCreate";
import ProductSpecs from "./pages/ProductSpecs";
import ProductPricing from "./pages/ProductPricing";
import ProductInventory from "./pages/ProductInventory";
import ResourceManagement from "./pages/ResourceManagement";
import Whitepaper from "./pages/Whitepaper";
import PoolKeys from "./pages/PoolKeys";
import SOPManagement from "./pages/SOPManagement";
import ProductDispatch from "./pages/ProductDispatch";
import CustomsOperations from "./pages/CustomsOperations";
import DocumentOperations from "./pages/DocumentOperations";
import FinancialOperations from "./pages/FinancialOperations";
import ExceptionHandling from "./pages/ExceptionHandling";
import SupportFinance from "./pages/SupportFinance";
import SupportAudit from "./pages/SupportAudit";
import Execution from "./pages/Execution";
import PriceManagement from "./pages/PriceManagement";
import QuoteManagement from "./pages/QuoteManagement";
import ExceptionMonitor from "./pages/ExceptionMonitor";
import RuleConfiguration from "./pages/configuration/RuleConfiguration";
import AddressLibrary from "./pages/configuration/AddressLibrary";
import SystemConfiguration from "./pages/configuration/SystemConfiguration";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            {/* 首页 */}
            <Route path="/" element={<Dashboard />} />
            
            {/* 产品枢纽 */}
            <Route path="/products" element={<Products />} />
            <Route path="/products/create" element={<ProductCreate />} />
            <Route path="/products/specs" element={<ProductSpecs />} />
            <Route path="/products/pricing" element={<ProductPricing />} />
            <Route path="/products/inventory" element={<ProductInventory />} />
            <Route path="/products/resources" element={<ResourceManagement />} />
            <Route path="/products/whitepaper" element={<Whitepaper />} />
            <Route path="/products/poolkeys" element={<PoolKeys />} />
            <Route path="/products/sop" element={<SOPManagement />} />
            
            {/* 履约中心 */}
            <Route path="/fulfillment/dispatch" element={<ProductDispatch />} />
            <Route path="/fulfillment/customs" element={<CustomsOperations />} />
            <Route path="/fulfillment/documents" element={<DocumentOperations />} />
            <Route path="/fulfillment/finance" element={<FinancialOperations />} />
            <Route path="/fulfillment/exceptions" element={<ExceptionHandling />} />
            
            {/* 支持中心 */}
            <Route path="/support/finance" element={<SupportFinance />} />
            <Route path="/support/audit" element={<SupportAudit />} />
            
            {/* 配置中心 */}
            <Route path="/configuration/rules" element={<RuleConfiguration />} />
            <Route path="/configuration/address" element={<AddressLibrary />} />
            <Route path="/configuration/system" element={<SystemConfiguration />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
