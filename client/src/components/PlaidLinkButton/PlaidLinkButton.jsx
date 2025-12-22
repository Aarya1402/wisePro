import { useEffect, useState, useCallback } from "react";
import { usePlaidLink } from "react-plaid-link";
import {
  createLinkToken,
  exchangePublicToken,
} from "../../api/plaid.api";

const PlaidLinkButton = ({ onLinked }) => {
  const [linkToken, setLinkToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    createLinkToken()
      .then(data => setLinkToken(data.link_token))
      .catch(err => {
        console.error(err);
        setError(err.message || 'Failed to create link token');
      });
  }, []);

  const onSuccess = useCallback(
    async (public_token) => {
      setLoading(true);
      try {
        await exchangePublicToken(public_token);
        onLinked(); // refresh transactions
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [onLinked]
  );

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  return (
    <div>
      <button onClick={() => open()} disabled={!ready || !linkToken} >
        {loading ? "Linking..." : !ready || !linkToken ? "Preparing..." : "Link Bank Account"}
      </button>
      {error && <div style={{ color: 'crimson', marginTop: 8 }}>{error}</div>}
    </div>
  );
};

export default PlaidLinkButton;
