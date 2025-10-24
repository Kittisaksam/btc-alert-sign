export interface AlertData {
  previousPrice: number;
  currentPrice: number;
  dropPercentage: number;
  timestamp: Date;
}

export class AlertService {
  sendAlert(data: AlertData): void {
    const message = this.formatAlertMessage(data);

    // Log to console (can be extended to send emails, SMS, webhook, etc.)
    console.log('\n' + '='.repeat(60));
    console.log('🚨 BTC PRICE ALERT! 🚨');
    console.log('='.repeat(60));
    console.log(message);
    console.log('='.repeat(60) + '\n');
  }

  private formatAlertMessage(data: AlertData): string {
    const lines = [
      `Timestamp: ${data.timestamp.toLocaleString()}`,
      `Previous Price: $${data.previousPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      `Current Price:  $${data.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      `Price Drop:     ${data.dropPercentage.toFixed(2)}%`,
      ``,
      `⚠️  Bitcoin price has dropped by ${data.dropPercentage.toFixed(2)}%!`,
    ];

    return lines.join('\n');
  }
}
