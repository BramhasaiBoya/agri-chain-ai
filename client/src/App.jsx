import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage        from './pages/LandingPage';
import FarmerDashboard   from './pages/FarmerDashboard';
import BuyerDashboard    from './pages/BuyerDashboard';
import Marketplace       from './pages/Marketplace';
import Simulator         from './pages/Simulator';
import AddProduce        from './pages/AddProduce';
import AIPriceForecast   from './pages/AIPriceForecast';
import Logistics         from './pages/Logistics';
import MarketIntelligence from './pages/MarketIntelligence';
import AdminDashboard    from './pages/AdminDashboard';
import AuthPages         from './pages/AuthPages';
import MyProduce         from './pages/MyProduce';
import OrdersPage        from './pages/OrdersPage';
import MarketPrices      from './pages/MarketPrices';
import AgriAnalytics     from './pages/AgriAnalytics';
import UserProfile       from './pages/UserProfile';
import KisanAIAssistant  from './components/KisanAIAssistant';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/"          element={<LandingPage />} />
          <Route path="/login"     element={<AuthPages type="login" />} />
          <Route path="/register"  element={<AuthPages type="register" />} />

          {/* Shared feature pages */}
          <Route path="/marketplace"   element={<Marketplace />} />
          <Route path="/supply-chain"  element={<Simulator />} />
          <Route path="/intelligence"  element={<MarketIntelligence />} />
          <Route path="/forecast"      element={<AIPriceForecast />} />
          <Route path="/logistics"     element={<Logistics />} />

          {/* Farmer portal - Distinct pages */}
          <Route path="/farmer/dashboard"   element={<FarmerDashboard />} />
          <Route path="/farmer/produce"     element={<MyProduce />} />
          <Route path="/farmer/add-produce" element={<AddProduce />} />
          <Route path="/farmer/prices"      element={<MarketPrices />} />
          <Route path="/farmer/forecast"    element={<AIPriceForecast />} />
          <Route path="/farmer/matches"     element={<Marketplace />} />
          <Route path="/farmer/orders"      element={<OrdersPage role="FARMER" />} />
          <Route path="/farmer/logistics"   element={<Logistics />} />
          <Route path="/farmer/analytics"   element={<AgriAnalytics />} />
          <Route path="/farmer/profile"     element={<UserProfile role="FARMER" />} />

          {/* Buyer portal - Distinct pages */}
          <Route path="/buyer/dashboard"    element={<BuyerDashboard />} />
          <Route path="/buyer/requirements" element={<AddProduce />} />
          <Route path="/buyer/matches"      element={<Marketplace />} />
          <Route path="/buyer/orders"       element={<OrdersPage role="BUYER" />} />
          <Route path="/buyer/supply-chain" element={<Simulator />} />
          <Route path="/buyer/logistics"    element={<Logistics />} />
          <Route path="/buyer/intelligence" element={<MarketIntelligence />} />
          <Route path="/buyer/forecast"     element={<AIPriceForecast />} />
          <Route path="/buyer/profile"      element={<UserProfile role="BUYER" />} />

          {/* Admin */}
          <Route path="/admin"  element={<AdminDashboard />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <KisanAIAssistant />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
