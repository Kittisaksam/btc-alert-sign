import { PriceMonitor } from './priceMonitor';

const monitor = new PriceMonitor();

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\nReceived SIGINT, shutting down gracefully...');
  monitor.stop();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n\nReceived SIGTERM, shutting down gracefully...');
  monitor.stop();
  process.exit(0);
});

// Start the monitor
monitor.start().catch((error) => {
  console.error('Failed to start price monitor:', error);
  process.exit(1);
});
