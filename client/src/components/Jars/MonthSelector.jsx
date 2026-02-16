import styles from './MonthSelector.module.css';

const MonthSelector = ({ value, onChange }) => {
  const getLastSixMonths = () => {
    const months = [];
    const now = new Date();

    for (let i = 0; i < 6; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

      const value = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, '0')}`;

      const label = date.toLocaleString('default', {
        month: 'long',
        year: 'numeric',
      });

      months.push({ value, label });
    }

    return months;
  };

  const months = getLastSixMonths();

  return (
    <select
      className={styles.select}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {months.map((m) => (
        <option key={m.value} value={m.value}>
          {m.label}
        </option>
      ))}
    </select>
  );
};

export default MonthSelector;
