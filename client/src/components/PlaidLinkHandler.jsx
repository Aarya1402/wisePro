import { useCallback, useEffect, useState } from 'react';
import { usePlaidLink } from 'react-plaid-link';

import { createLinkToken, exchangePublicToken } from '../api/plaid.api';

const PlaidLinkHandler = ({ onLinked }) => {
  const [linkToken, setLinkToken] = useState(null);

  useEffect(() => {
    const generateToken = async () => {
      const data = await createLinkToken();
      setLinkToken(data.link_token);
    };

    generateToken();
  }, []);

  const onSuccess = useCallback(
    async (public_token) => {
      await exchangePublicToken(public_token);

      // Notify parent (DashboardPage)
      onLinked?.();
    },
    [onLinked]
  );

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  useEffect(() => {
    if (ready && linkToken) {
      open(); // OPEN PLAID IMMEDIATELY
    }
  }, [ready, linkToken, open]);

  return null; // no visible button
};

export default PlaidLinkHandler;
