import { useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import Toast from '../common/Toast.jsx';
import PlaidLinkHandler from '../PlaidLinkHandler.jsx';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const sidebarRef = useRef(null);
  const itemsRef = useRef([]);

  const [linking, setLinking] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const menuItems = [
    { label: 'Dashboard', route: '/dashboard', exact: true },
    { label: 'Account Details', route: '/accounts', exact: true },
    { label: 'Transactions Details', route: '/transactions', exact: true },
    { label: 'Jars', route: '/jars', exact: true },
    { label: 'My Investments', route: '/investments', exact: true },
    { label: 'Profile & Settings', route: '/profile', exact: true },
    { label: 'Link Account', action: 'link', exact: true },
    { label: 'Convert', route: '/convert', exact: true },
    { label: 'News', route: '/news', exact: true },
  ];

  useGSAP(() => {
    gsap.from(sidebarRef.current, {
      x: -300,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    gsap.from(itemsRef.current, {
      x: -20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out',
      delay: 0.5,
    });
  }, { scope: sidebarRef });

  const handleItemClick = (item) => {
    if (item.route) {
      navigate(item.route);
      return;
    }

    if (item.action === 'link') {
      setLinking(true);
      return;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <>
      <aside className={styles.sidebar} ref={sidebarRef}>
        <div className={styles.menu}>
          <div className={styles.section}>
            {menuItems.map((item, index) => {
              const isActive =
                item.route && location.pathname.startsWith(item.route);

              return (
                <div
                  key={item.label}
                  ref={(el) => (itemsRef.current[index] = el)}
                  className={`${styles.item} ${isActive ? styles.active : ''}`}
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
            window.dispatchEvent(new Event('dashboard:refresh'));
            setTimeout(() => setShowToast(false), 2000);
          }}
        />
      )}

      {showToast && <Toast message="Account linked successfully" />}
    </>
  );
};

export default Sidebar;
