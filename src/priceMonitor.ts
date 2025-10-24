import { PriceService, PriceData } from './priceService';
import { AlertService, AlertData } from './alertService';
import { config } from './config';

export class PriceMonitor {
  private priceService: PriceService;
  private alertService: AlertService;
  private previousPrice: number | null = null;
  private intervalId: NodeJS.Timeout | null = null;
  private isRunning: boolean = false;

  constructor() {
    this.priceService = new PriceService();
    this.alertService = new AlertService();
  }

  async start(): Promise<void> {
    if (this.isRunning) {
      console.log('Price monitor is already running');
      return;
    }

    this.isRunning = true;
    console.log('🚀 Starting BTC Price Monitor...');
    console.log(`📊 Checking price every ${config.checkInterval / 1000} seconds`);
    console.log(`⚠️  Alert threshold: ${config.priceDropThreshold}% price drop\n`);

    // Check price immediately on start
    await this.checkPrice();

    // Set up interval for periodic checks
    this.intervalId = setInterval(async () => {
      await this.checkPrice();
    }, config.checkInterval);
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
    console.log('🛑 Price monitor stopped');
  }

  private async checkPrice(): Promise<void> {
    try {
      const priceData = await this.priceService.getPriceData();
      const currentPrice = priceData.price;

      console.log(`[${priceData.timestamp.toLocaleTimeString()}] Current BTC Price: $${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

      // If we have a previous price, check for drop
      if (this.previousPrice !== null) {
        const dropPercentage = this.calculateDropPercentage(this.previousPrice, currentPrice);

        if (dropPercentage >= config.priceDropThreshold) {
          const alertData: AlertData = {
            previousPrice: this.previousPrice,
            currentPrice,
            dropPercentage,
            timestamp: priceData.timestamp,
          };

          this.alertService.sendAlert(alertData);
        } else if (dropPercentage > 0) {
          console.log(`   ↘️  Price dropped by ${dropPercentage.toFixed(2)}% (below threshold)`);
        } else if (dropPercentage < 0) {
          console.log(`   ↗️  Price increased by ${Math.abs(dropPercentage).toFixed(2)}%`);
        }
      }

      // Update previous price
      this.previousPrice = currentPrice;
    } catch (error) {
      if (error instanceof Error) {
        console.error(`❌ Error checking price: ${error.message}`);
      } else {
        console.error('❌ Unknown error occurred while checking price');
      }
    }
  }

  private calculateDropPercentage(oldPrice: number, newPrice: number): number {
    return ((oldPrice - newPrice) / oldPrice) * 100;
  }

  getStatus(): { isRunning: boolean; currentPrice: number | null } {
    return {
      isRunning: this.isRunning,
      currentPrice: this.previousPrice,
    };
  }
}
