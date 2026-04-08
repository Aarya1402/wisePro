import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

import Sidebar from './components/Layout/Sidebar';
import Navbar from './components/Navbar/Navbar';
import { ToastProvider } from './context/ToastContext';
import AccountDetailsPage from './pages/AccountDetailsPage/AccountDetailsPage';
import AuthPage from './pages/AuthPage/AuthPage';
import BudgetsPage from './pages/BudgetsPage/BudgetsPage';
import ConvertPage from './pages/ConvertPage/ConvertPage';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import FinancialHealthPage from './pages/FinancialHealthPage/FinancialHealthPage';
import InvestmentsPage from './pages/InvestmentsPage/InvestmentsPage';
import NewsPage from './pages/NewsPage/NewsPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage/ProfileSettingsPage';
import TransactionsPage from './pages/TransactionsPage/TransactionsPage';
import VerifyEmailPage from './pages/VerifyEmailPage/VerifyEmailPage';
function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/';

  return (
    <>
      <Navbar />
      {!isAuthPage && <Sidebar />}
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/accounts" element={<AccountDetailsPage />} />
        <Route path="/jars" element={<BudgetsPage />} />"
        <Route path="/convert" element={<ConvertPage />} />
        <Route path="/profile" element={<ProfileSettingsPage />} />
        <Route path="/investments" element={<InvestmentsPage />} />
        <Route path="/financialhealth" element={<FinancialHealthPage />} />
        <Route path="/news" element={<NewsPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ToastProvider>
      <Router>
        <AppContent />
      </Router>
    </ToastProvider>
  );
}

export default App;
