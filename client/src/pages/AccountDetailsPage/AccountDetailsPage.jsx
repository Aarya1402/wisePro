import { useEffect, useState } from "react";
import DashboardLayout from "../../components/common/DashboardLayout";
import Spinner from "../../components/Spinner/Spinner";
import { fetchAccounts } from "../../api/plaid.api";
import CurrencyTabs from "../../components/Accounts/CurrencyTabs";
import AccountDetailsCard from "../../components/Accounts/AccountDetailsCard";
import NoAccountsCard from "../../components/Accounts/NoAccountsCard";
import InfoBanner from "../../components/Accounts/InfoBanner";
import styles from "./AccountDetailsPage.module.css"
const AccountDetailsPage = () => {
  const [accounts, setAccounts] = useState([]);
  const [currency, setCurrency] = useState("USD");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await fetchAccounts();
      setAccounts(data);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <Spinner />;

  // ✅ FILTER (NOT FIND)
  const accountsForCurrency = accounts.filter(
    (a) => a.balances?.iso_currency_code === currency
  );

  return (
    <>
      {loading && <div className={styles.loaderWrapper}>
        <Spinner />
      </div>}
      {!loading &&
        <DashboardLayout
          header="Account Details"
        >
          <CurrencyTabs value={currency} onChange={setCurrency} />

          {accountsForCurrency.length === 0 ? (
            <NoAccountsCard />
          ) : (
            accountsForCurrency.map((account) => (
              <AccountDetailsCard
                key={account.account_id}
                account={account}
              />
            ))
          )}

          <InfoBanner />
        </DashboardLayout>}</>
  );
};

export default AccountDetailsPage;
