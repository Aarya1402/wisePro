import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Spinner from "../../components/Spinner/Spinner";
import PlaidLinkButton from "../../components/PlaidLinkButton/PlaidLinkButton";
import TransactionsList from "../../components/TransactionsList/TransactionsList";
import { fetchTransactions } from "../../api/plaid.api";

const DashboardPage = () => {
  const username = "User";
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTransactions = async () => {
    try {
      const data = await fetchTransactions();
      setTransactions(data);
      // if there are no transactions, show friendly message rather than an error
      if (!data || data.length === 0) {
        setError(null);
      }
    } catch (err) {
      // redirect to login on unauthorized
      if (err.message && err.message.toLowerCase().includes("unauthorized")) {
        navigate("/");
        return;
      }
      setError(err.message);
    }
  };

  useEffect(() => {
    // Ensure user is logged in
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    const stored = localStorage.getItem("user");
    if (stored) {
      setUser(JSON.parse(stored));
    } else {
      // If no user in localStorage, fetch current user from API and cache it
      const base = import.meta.env.VITE_API_URL || "http://localhost:4000";
      fetch(`${base}/api/auth/getUser`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => r.json())
        .then((u) => {
          if (u) {
            setUser(u);
            localStorage.setItem("user", JSON.stringify(u));
          }
        })
        .catch(() => {});
    }

    loadTransactions().finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: 24 }}>
      <h1>Hello {user?.name || username} 👋</h1>

      <PlaidLinkButton onLinked={loadTransactions} />

      <h2 style={{ marginTop: 32 }}>Transactions</h2>
      {transactions.length === 0 && !error ? (
        <div>
          <p>No linked accounts yet — link a bank account to import transactions.</p>
        </div>
      ) : (
        <TransactionsList transactions={transactions} />
      )}
    </div>
  );
};

export default DashboardPage;
