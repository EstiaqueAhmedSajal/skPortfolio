import type { AppEnvironment } from './environment.model';

export const environment: AppEnvironment = {
  production: true,
  siteUrl: 'https://your-portfolio.vercel.app',
  /**
   * Public Web3Forms access key (safe for frontend use).
   * Get a free key at https://web3forms.com and paste it here before deploying.
   */
  web3formsAccessKey: '',
};
