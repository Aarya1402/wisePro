import { CURRENCY_MAP } from "../constants/currencyMap";

export const formatCurrency = (amount, currency = "USD") => {
  const config = CURRENCY_MAP[currency];

  if (!config) return `${amount}`;

  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.code,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
