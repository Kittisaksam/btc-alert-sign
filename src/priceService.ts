import axios from 'axios';
import { config } from './config';

export interface PriceData {
  price: number;
  timestamp: Date;
}

export class PriceService {
  async getCurrentPrice(): Promise<number> {
    try {
      const response = await axios.get(config.apiEndpoint);
      const price = response.data.bitcoin.usd;

      if (typeof price !== 'number' || isNaN(price)) {
        throw new Error('Invalid price data received from API');
      }

      return price;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Failed to fetch BTC price: ${error.message}`);
      }
      throw error;
    }
  }

  async getPriceData(): Promise<PriceData> {
    const price = await this.getCurrentPrice();
    return {
      price,
      timestamp: new Date(),
    };
  }
}
