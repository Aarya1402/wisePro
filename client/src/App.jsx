import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import AuthPage from "./pages/AuthPage/AuthPage";
import DashboardPage from "./pages/DashboardPage/DashboardPage";
import VerifyEmailPage from "./pages/VerifyEmailPage/VerifyEmailPage";
import TransactionsPage from "./pages/TransactionsPage/TransactionsPage";
import AccountDetailsPage from "./pages/AccountDetailsPage/AccountDetailsPage";
import BudgetsPage from "./pages/BudgetsPage/BudgetsPage";
import ConvertPage from "./pages/ConvertPage/ConvertPage";
import { useLocation } from "react-router-dom";
import Sidebar from "./components/Layout/Sidebar"; 
import ProfileSettingsPage from "./pages/ProfileSettingsPage/ProfileSettingsPage";
function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/";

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
        <Route path="/profile" element={<ProfileSettingsPage/>}/>
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

