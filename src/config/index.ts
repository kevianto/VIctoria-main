export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  useMockData: import.meta.env.VITE_USE_MOCK_DATA === 'true',
  stripePublishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
  defaultCurrency: import.meta.env.VITE_DEFAULT_CURRENCY || 'KES',
  mpesaPollInterval: parseInt(import.meta.env.VITE_MPESA_POLL_INTERVAL || '5000'),
  mpesaPollTimeout: parseInt(import.meta.env.VITE_MPESA_POLL_TIMEOUT || '90000'),
};
