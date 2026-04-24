import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useTheme } from '../../context/ThemeContext';
import MoonIcon from '../../icons/MoonIcon';
import SunIcon from '../../icons/SunIcon';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const navbarRef = useRef(null);
  const logoRef = useRef(null);
  const themeBtnRef = useRef(null);

  useGSAP(() => {
    gsap.from(navbarRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    gsap.from(logoRef.current, {
      scale: 0,
      rotation: -180,
      duration: 1,
      delay: 0.5,
      ease: 'back.out(1.7)',
    });
  }, { scope: navbarRef });

  const handleToggleTheme = () => {
    gsap.to(themeBtnRef.current, {
      rotation: '+=180',
      duration: 0.5,
      ease: 'power2.inOut',
    });
    toggleTheme();
  };

  return (
    <header className={styles.navbar} ref={navbarRef}>
      <div className={styles.left}>
        <div className={styles.logo} ref={logoRef}>
          W
        </div>
        <span className={styles.title}>WisePro</span>
      </div>

      <button
        ref={themeBtnRef}
        className={styles.iconBtn}
        onClick={handleToggleTheme}
        title="Toggle theme"
      >
        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
      </button>
    </header>
  );
};

export default Navbar;
