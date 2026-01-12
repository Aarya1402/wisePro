export interface PlaidPersonalFinanceCategory {
  primary?: string | null;
  detailed?: string | null;
}

export interface PlaidTransaction {
  transaction_id: string;
  name?: string | null;
  merchant_name?: string | null;
  date: string;
  amount: number;
  iso_currency_code?: string | null;
  pending: boolean;
  personal_finance_category?: PlaidPersonalFinanceCategory | null;
  category?: string[] | null;
  account_id?: string;
}


