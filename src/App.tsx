import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Whitepaper from "./pages/Whitepaper";
import PoolKeys from "./pages/PoolKeys";
import SOPManagement from "./pages/SOPManagement";
import Orders from "./pages/Orders";
import Dispatch from "./pages/Dispatch";
import Execution from "./pages/Execution";
import PriceManagement from "./pages/PriceManagement";
import QuoteManagement from "./pages/QuoteManagement";
import Forecast from "./pages/Forecast";
import InventoryPlanning from "./pages/InventoryPlanning";
import Procurement from "./pages/Procurement";
import ExceptionMonitor from "./pages/ExceptionMonitor";
import ExceptionHandling from "./pages/ExceptionHandling";
import ReportInsights from "./pages/ReportInsights";
import ReportList from "./pages/ReportList";
import SystemSettings from "./pages/SystemSettings";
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
            <Route path="/products/whitepaper" element={<Whitepaper />} />
            <Route path="/products/poolkeys" element={<PoolKeys />} />
            <Route path="/products/sop" element={<SOPManagement />} />
            
            {/* 履约中心 */}
            <Route path="/fulfillment/orders" element={<Orders />} />
            <Route path="/fulfillment/dispatch" element={<Dispatch />} />
            <Route path="/fulfillment/execution" element={<Execution />} />
            
            {/* 价格中心 */}
            <Route path="/pricing/management" element={<PriceManagement />} />
            <Route path="/pricing/quotes" element={<QuoteManagement />} />
            
            {/* 库存中心 */}
            <Route path="/inventory/forecast" element={<Forecast />} />
            <Route path="/inventory/planning" element={<InventoryPlanning />} />
            <Route path="/inventory/procurement" element={<Procurement />} />
            
            {/* 异常中心 */}
            <Route path="/exceptions/monitor" element={<ExceptionMonitor />} />
            <Route path="/exceptions/handling" element={<ExceptionHandling />} />
            
            {/* 报表中心 */}
            <Route path="/reports/insights" element={<ReportInsights />} />
            <Route path="/reports/list" element={<ReportList />} />
            
            {/* 系统设置 */}
            <Route path="/settings" element={<SystemSettings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
