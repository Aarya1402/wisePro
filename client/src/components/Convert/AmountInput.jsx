const AmountInput = ({ value, onChange }) => (
  <input
    type="number"
    value={value}
    onChange={(e) => onChange(+e.target.value)}
  />
);

export default AmountInput;
