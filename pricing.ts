
import type { AppConfig, CustomerType, MarketRegion } from './types.ts';

interface TierPricing {
    setup: number;
    monthly: number;
    additionalUserTier1: number; // Cost for users 2-11
    additionalUserTier2: number; // Cost for users 12+
}

type Tier = NonNullable<AppConfig['tier']>;
type Region = MarketRegion;

// Only Standard prices are defined now. Single User is calculated dynamically.
const pricingTable: Record<Region, { standard: Record<Tier, TierPricing> }> = {
    LATAM: {
        standard: {
            tier1: { setup: 1000, monthly: 80, additionalUserTier1: 18, additionalUserTier2: 12 },
            tier2: { setup: 1500, monthly: 120, additionalUserTier1: 25, additionalUserTier2: 18 },
            tier3: { setup: 2500, monthly: 300, additionalUserTier1: 35, additionalUserTier2: 25 },
        },
    },
    NA: {
        standard: {
            tier1: { setup: 1500, monthly: 150, additionalUserTier1: 20, additionalUserTier2: 15 },
            tier2: { setup: 2500, monthly: 250, additionalUserTier1: 25, additionalUserTier2: 20 },
            tier3: { setup: 4000, monthly: 400, additionalUserTier1: 30, additionalUserTier2: 25 },
        },
    },
    EU: {
        standard: {
            tier1: { setup: 1300, monthly: 120, additionalUserTier1: 20, additionalUserTier2: 15 },
            tier2: { setup: 2000, monthly: 200, additionalUserTier1: 25, additionalUserTier2: 20 },
            tier3: { setup: 3500, monthly: 350, additionalUserTier1: 30, additionalUserTier2: 25 },
        },
    },
};


interface PricingInfo {
    setup: number;
    monthly: number; // Base monthly cost
    totalMonthly: number;
    currency: '€' | '$';
    setupCommission: number;
    monthlyCommission: number;
}

const defaultPricing: TierPricing = { setup: 4000, monthly: 400, additionalUserTier1: 30, additionalUserTier2: 25 };
const USER_TIER1_LIMIT = 10;

export const getPricing = (tier: AppConfig['tier'], region: MarketRegion, customerType: CustomerType, userCount: number): PricingInfo => {
    const effectiveTier = tier || 'tier3';
    const regionPricing = pricingTable[region] || pricingTable.NA;
    const currency = region === 'EU' ? '€' : '$';
    
    // Always start with the Standard plan base prices
    const plan = regionPricing.standard[effectiveTier] || defaultPricing;

    let setup = 0;
    let monthly = 0;
    let totalMonthly = 0;

    if (customerType === 'single_user') {
        // Apply exactly 25% discount (pay 75%) on both Setup and Monthly fees
        setup = Math.round(plan.setup * 0.75);
        monthly = Math.round(plan.monthly * 0.75);
        totalMonthly = monthly;
    } else { // Standard business plan
        setup = plan.setup;
        monthly = plan.monthly;
        
        let additionalUserCost = 0;
        const additionalUsers = Math.max(0, userCount - 1);

        if (additionalUsers > 0) {
            const usersInTier1 = Math.min(additionalUsers, USER_TIER1_LIMIT);
            additionalUserCost += usersInTier1 * plan.additionalUserTier1;
            
            const usersInTier2 = Math.max(0, additionalUsers - USER_TIER1_LIMIT);
            if (usersInTier2 > 0) {
                additionalUserCost += usersInTier2 * plan.additionalUserTier2;
            }
        }
        totalMonthly = monthly + additionalUserCost;
    }

    const setupCommission = setup * 0.30;
    const monthlyCommission = totalMonthly * 0.10;

    return {
        setup,
        monthly,
        totalMonthly,
        currency,
        setupCommission,
        monthlyCommission,
    };
};
