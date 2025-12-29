import SideCard from "./SideCard";

const AutoConvertCard = () => {
  return (
    <SideCard
      title="Auto-Convert"
      subtitle="Automatically convert when rate hits your target"
    >
      <label>Target Rate</label>
      <input  value="0.9200" />

      <label style={{ marginTop: 8 }}>
        <input type="checkbox" /> Enable Auto-Convert
      </label>
    </SideCard>
  );
};

export default AutoConvertCard;
