import styles from "./InfoBanner.module.css";

const InfoBanner = () => {
  return (
    <div className={styles.banner}>
      <div className={styles.icon}>🏦</div>
      <div>
        <strong>Local bank details in 40+ countries</strong>
        <p>
          Get paid like a local in USD, EUR, GBP, AUD, CAD, and more.
          Share your account details to receive money faster and cheaper.
        </p>
      </div>
    </div>
  );
};

export default InfoBanner;
