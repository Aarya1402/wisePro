import SideCard from './SideCard';

const RateAlertsCard = () => {
  return (
    <SideCard
      title="Rate Alerts"
      subtitle="Get notified of favorable rate changes"
    >
      <label>
        <input type="checkbox" /> Enable Alerts (USD → EUR)
      </label>
    </SideCard>
  );
};

export default RateAlertsCard;
