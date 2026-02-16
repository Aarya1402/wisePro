import style from './WelcomeHeader.module.css';

const WelcomeHeader = ({ user }) => (
  <>
    <div className={style.container}>
      <div className={style.title}>Welcome back, {user?.name || 'user'}!</div>
      <div className={style.subtitle}>
        Here's what's happening with your account today
      </div>
    </div>
  </>
);
export default WelcomeHeader;
