import styles from "./Sidebar.module.css";
import Toast from "../common/Toast.jsx";
import PlaidLinkHandler from "../PlaidLinkHandler.jsx";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [linking, setLinking] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const menuItems = [
    { label: "Dashboard", route: "/dashboard", exact: true },
    // { label: "Send Money", exact:true},
    // { label: "Add Money", exact:true},
    // { label: "Request Money", exact:true},
    { label: "Convert", route: "/convert", exact: true },
    // { label: "Cards" , exact:true},
    { label: "Account Details", route: "/accounts", exact: true },
     { label: "Transactions Details", route: "/transactions", exact: true },
    // { label: "Recipients" },
    { label: "Jars", route: "/jars", exact: true },
    { label: "My Investments", route:"/investments", exact:true},
    { label: "AI Insights", route:"/financialhealth", exact:true},
    
    { label: "Profile & Settings", route: "/profile", exact: true },
    { label: "Link Account", action: "link", exact: true },
    { label: "News", route:"/news", exact:true},
   
  ];

  const handleItemClick = (item) => {
    if (item.route) {
      navigate(item.route);
      return;
    }

    if (item.action === "link") {
      setLinking(true);
      return;
    }

    console.log("Clicked menu item:", item.label);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      <aside className={styles.sidebar}>
        <div className={styles.menu}>
          <div className={styles.section}>
            {menuItems.map((item) => {
              const isActive =
                item.route && location.pathname.startsWith(item.route);

              return (
                <div
                  key={item.label}
                  className={`${styles.item} ${isActive ? styles.active : ""
                    }`}
                  onClick={() => handleItemClick(item)}
                >
                  {item.label}
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.logout} onClick={logout}>
          Logout
        </div>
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
