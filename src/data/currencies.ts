import { CurrencyCode, CurrencyConfig } from '../types';

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: {
    code: 'INR',
    symbol: '₹',
    name: 'Indian Rupee',
    rateAgainstINR: 1,
  },
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'US Dollar',
    rateAgainstINR: 0.012,
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'British Pound',
    rateAgainstINR: 0.0094,
  },
  AED: {
    code: 'AED',
    symbol: 'AED ',
    name: 'UAE Dirham',
    rateAgainstINR: 0.044,
  },
  SGD: {
    code: 'SGD',
    symbol: 'S$',
    name: 'Singapore Dollar',
    rateAgainstINR: 0.016,
  },
};

export interface DeliveryCountry {
  code: string;
  name: string;
  flag: string;
  currency: CurrencyCode;
  cities: string[];
  expressPincodes: string[];
  samplePincode: string;
}

export const SUPPORTED_COUNTRIES: DeliveryCountry[] = [
  {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    cities: ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Pune'],
    expressPincodes: ['400001', '400050', '110001', '560001', '500001', '411001'],
    samplePincode: '400050',
  },
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    cities: ['New York City', 'Los Angeles', 'Miami', 'Chicago'],
    expressPincodes: ['10001', '10012', '90001', '90210', '33101'],
    samplePincode: '10012',
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    cities: ['London', 'Manchester', 'Birmingham'],
    expressPincodes: ['SW1A', 'EC1A', 'W1D', 'M1'],
    samplePincode: 'SW1A 1AA',
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    currency: 'AED',
    cities: ['Dubai Downtown', 'Dubai Marina', 'Abu Dhabi'],
    expressPincodes: ['00000', '337-1500', '12345'],
    samplePincode: 'Dubai Marina',
  },
  {
    code: 'SG',
    name: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    cities: ['Singapore Central', 'Orchard', 'Marina Bay'],
    expressPincodes: ['238801', '049318', '018956'],
    samplePincode: '238801',
  },
];

export function formatPrice(priceInINR: number, currency: CurrencyCode): string {
  const config = CURRENCIES[currency] || CURRENCIES.INR;
  const converted = priceInINR * config.rateAgainstINR;
  
  if (currency === 'INR') {
    return `₹${Math.round(converted).toLocaleString('en-IN')}`;
  }
  if (currency === 'USD' || currency === 'SGD') {
    return `${config.symbol}${converted.toFixed(2)}`;
  }
  if (currency === 'GBP') {
    return `£${converted.toFixed(2)}`;
  }
  return `${config.symbol}${Math.round(converted)}`;
}
