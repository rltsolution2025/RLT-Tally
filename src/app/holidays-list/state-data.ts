export interface IndianStateOrUT {
    name: string;
    slug: string;
    category: 'State' | 'Union Territory';
}

// 28 States and 8 Union Territories.
export const INDIAN_STATES_AND_UTS: readonly IndianStateOrUT[] = [
    { name: 'Andaman and Nicobar Islands', slug: 'andaman-and-nicobar-islands', category: 'Union Territory' },
    { name: 'Andhra Pradesh', slug: 'andhra-pradesh', category: 'State' },
    { name: 'Arunachal Pradesh', slug: 'arunachal-pradesh', category: 'State' },
    { name: 'Assam', slug: 'assam', category: 'State' },
    { name: 'Bihar', slug: 'bihar', category: 'State' },
    { name: 'Chandigarh', slug: 'chandigarh', category: 'Union Territory' },
    { name: 'Chhattisgarh', slug: 'chhattisgarh', category: 'State' },
    { name: 'Dadra and Nagar Haveli and Daman and Diu', slug: 'dadra-and-nagar-haveli-and-daman-and-diu', category: 'Union Territory' },
    { name: 'Delhi', slug: 'delhi', category: 'Union Territory' },
    { name: 'Goa', slug: 'goa', category: 'State' },
    { name: 'Gujarat', slug: 'gujarat', category: 'State' },
    { name: 'Haryana', slug: 'haryana', category: 'State' },
    { name: 'Himachal Pradesh', slug: 'himachal-pradesh', category: 'State' },
    { name: 'Jammu and Kashmir', slug: 'jammu-and-kashmir', category: 'Union Territory' },
    { name: 'Jharkhand', slug: 'jharkhand', category: 'State' },
    { name: 'Karnataka', slug: 'karnataka', category: 'State' },
    { name: 'Kerala', slug: 'kerala', category: 'State' },
    { name: 'Ladakh', slug: 'ladakh', category: 'Union Territory' },
    { name: 'Lakshadweep', slug: 'lakshadweep', category: 'Union Territory' },
    { name: 'Madhya Pradesh', slug: 'madhya-pradesh', category: 'State' },
    { name: 'Maharashtra', slug: 'maharashtra', category: 'State' },
    { name: 'Manipur', slug: 'manipur', category: 'State' },
    { name: 'Meghalaya', slug: 'meghalaya', category: 'State' },
    { name: 'Mizoram', slug: 'mizoram', category: 'State' },
    { name: 'Nagaland', slug: 'nagaland', category: 'State' },
    { name: 'Odisha', slug: 'odisha', category: 'State' },
    { name: 'Puducherry', slug: 'puducherry', category: 'Union Territory' },
    { name: 'Punjab', slug: 'punjab', category: 'State' },
    { name: 'Rajasthan', slug: 'rajasthan', category: 'State' },
    { name: 'Sikkim', slug: 'sikkim', category: 'State' },
    { name: 'Tamil Nadu', slug: 'tamil-nadu', category: 'State' },
    { name: 'Telangana', slug: 'telangana', category: 'State' },
    { name: 'Tripura', slug: 'tripura', category: 'State' },
    { name: 'Uttar Pradesh', slug: 'uttar-pradesh', category: 'State' },
    { name: 'Uttarakhand', slug: 'uttarakhand', category: 'State' },
    { name: 'West Bengal', slug: 'west-bengal', category: 'State' },
];

// Supported calendar years for every state and Union Territory.
export const INDIAN_HOLIDAY_YEARS: readonly number[] = [
    2019,
    2020,
    2021,
    2022,
    2023,
    2024,
    2025,
    2026,
    2027,
];

// Default calendar year.
export const DEFAULT_HOLIDAY_YEAR = 2026;

// Find a state or Union Territory using its URL slug.
export function getIndianStateBySlug(
    slug: string
): IndianStateOrUT | undefined {
    return INDIAN_STATES_AND_UTS.find(
        state => state.slug === slug
    );
}

// All supported states can access the same 2019–2027 calendar.
export function getAvailableHolidayYears(
    slug: string
): readonly number[] {
    const stateExists = INDIAN_STATES_AND_UTS.some(
        state => state.slug === slug
    );

    return stateExists ? INDIAN_HOLIDAY_YEARS : [];
}