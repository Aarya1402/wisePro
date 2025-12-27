import { useState } from "react";
import styles from "./Sidebar.module.css";
import Toast from "../common/Toast.jsx";
import PlaidLinkHandler from "../PlaidLinkHandler.jsx";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [active, setActive] = useState("Dashboard");
  const [linking, setLinking] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { label: "Dashboard", route: "/dashboard" },
    { label: "Send Money" },
    { label: "Add Money" },
    { label: "Request Money" },
    { label: "Convert" },
    { label: "Cards" },
    { label: "Account Details", route: "/accounts" },
    { label: "Recipients" },
    { label: "Jars",route: "/jars" },
    { label: "Assets" },
    { label: "Scheduled Transfers" },
    { label: "Batch Payments" },
    { label: "Profile & Settings" },
    { label: "Link Account", action: "link" },
    { label: "Transactions Details", route: "/transactions" }
  ];

  const handleItemClick = (item) => {
    setActive(item.label);

    // Route navigation
    if (item.route) {
      navigate(item.route);
      return;
    }

    // Special action
    if (item.action === "link") {
      setLinking(true);
      return;
    }

    // Default fallback → just log the item name
    console.log("Clicked menu item:", item.label);
  };

  const logout = () => () => {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <>
      <aside className={styles.sidebar}>
        <div className={styles.menu}>
          <div className={styles.section}>
            {menuItems.map(item => (
              <div
                key={item.label}
                className={`${styles.item} ${
                  active === item.label ? styles.active : ""
                }`}
                onClick={() => handleItemClick(item)}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.logout} onClick={logout()}>Logout</div>
      </aside>

      {linking && (
        <PlaidLinkHandler
          onLinked={() => {
            setLinking(false);
            setShowToast(true);
            window.dispatchEvent(new Event("dashboard:refresh"));
            setTimeout(() => setShowToast(false), 2000);
          }}
        />
      )}

      {showToast && <Toast message="Account linked successfully" />}
    </>
  );
};

export default Sidebar;
