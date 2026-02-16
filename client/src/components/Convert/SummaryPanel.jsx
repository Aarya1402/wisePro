import styles from './ConverterCard.module.css';

const SummaryPanel = ({ rate, converted, from, to }) => {
  if (!rate) return <div className={styles.card}>No conversion yet</div>;

  return (
    <div className={styles.card}>
      <p>
        Rate: 1 {from} = {rate} {to}
      </p>
      <h2>
        {converted} {to}
      </h2>
    </div>
  );
};

export default SummaryPanel;
