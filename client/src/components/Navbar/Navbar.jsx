import { useTheme } from '../../context/ThemeContext';
import MoonIcon from '../../icons/MoonIcon';
import SunIcon from '../../icons/SunIcon';
import styles from './Navbar.module.css';
const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={styles.navbar}>
      <div className={styles.left}>
        <div className={styles.logo}>W</div>
        <span className={styles.title}>WisePro</span>
      </div>

      <button
        className={styles.iconBtn}
        onClick={toggleTheme}
        title="Toggle theme"
      >
        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
      </button>
    </header>
  );
};

export default Navbar;
