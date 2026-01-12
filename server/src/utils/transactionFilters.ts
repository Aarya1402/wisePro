import { PlaidTransaction } from "../types/PlaidTransaction.type";

type FilterParams = {
    search?: string;
    minAmount?: string;
    maxAmount?: string;
    category?: string;
};


export const applyTransactionFilters = (
    transactions: PlaidTransaction[],
    filters: FilterParams
) => {
    let result = transactions;


    /** 🔍 SEARCH (name + category) */
    if (filters.search) {
        const q = filters.search.toLowerCase();


        result = result.filter(tx => {
            const nameMatch =
                tx.name?.toLowerCase().includes(q);


            const primaryCategoryMatch =
                tx.personal_finance_category?.primary
                    ?.toLowerCase()
                    .includes(q);;


            return nameMatch || primaryCategoryMatch;
        });
    }




    /** 💰 MIN AMOUNT */
    if (filters.minAmount) {
        const min = Number(filters.minAmount);
        result = result.filter(tx => tx.amount >= min);
    }


    /** 💰 MAX AMOUNT */
    if (filters.maxAmount) {
        const max = Number(filters.maxAmount);
        result = result.filter(tx => tx.amount <= max);
    }


    /** 🏷 CATEGORY */
    if (filters.category) {
        const cat = filters.category.toLowerCase();
        result = result.filter(tx =>
            tx.category?.some((c: string) =>
                c.toLowerCase().includes(cat)
            )
        );
    }


    return result;
};
