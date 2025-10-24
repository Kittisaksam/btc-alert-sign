import dotenv from 'dotenv';

dotenv.config();

export const config = {
  checkInterval: parseInt(process.env.CHECK_INTERVAL || '60000', 10),
  priceDropThreshold: parseFloat(process.env.PRICE_DROP_THRESHOLD || '5'),
  apiEndpoint: process.env.API_ENDPOINT || 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd',
};
