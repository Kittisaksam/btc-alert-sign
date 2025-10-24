# BTC Price Alert System

ระบบแจ้งเตือนราคา Bitcoin แบบ Real-time ที่จะแจ้งเตือนเมื่อราคา BTC ลดลงมากกว่า 5%

## Features

- ติดตามราคา Bitcoin แบบ Real-time
- แจ้งเตือนอัตโนมัติเมื่อราคาลดลงมากกว่าเกณฑ์ที่กำหนด (default: 5%)
- ใช้ CoinGecko API สำหรับดึงข้อมูลราคา (ไม่ต้อง API Key)
- แสดงการเปลี่ยนแปลงราคาแบบ Real-time
- ปรับแต่งค่าการตรวจสอบและเกณฑ์ได้

## Installation

```bash
# Install dependencies
npm install
```

## Configuration

สร้างไฟล์ `.env` จาก template:

```bash
cp .env.example .env
```

แก้ไขค่าใน `.env` ตามต้องการ:

```env
# ความถี่ในการตรวจสอบราคา (มิลลิวินาที)
CHECK_INTERVAL=60000

# เปอร์เซ็นต์การลดลงของราคาที่จะแจ้งเตือน
PRICE_DROP_THRESHOLD=5

# API endpoint
API_ENDPOINT=https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd
```

## Usage

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
# Build the project
npm run build

# Run the built application
npm start
```

### Watch Mode

```bash
npm run watch
```

## How It Works

1. **Price Monitoring**: ระบบจะตรวจสอบราคา Bitcoin ทุกๆ 1 นาที (หรือตามที่กำหนดใน `CHECK_INTERVAL`)

2. **Price Comparison**: เปรียบเทียบราคาปัจจุบันกับราคาก่อนหน้า

3. **Alert Trigger**: ถ้าราคาลดลงมากกว่าหรือเท่ากับ 5% (หรือตามที่กำหนดใน `PRICE_DROP_THRESHOLD`) ระบบจะแจ้งเตือนทันที

4. **Notification**: แสดงการแจ้งเตือนใน console พร้อมรายละเอียด:
   - ราคาก่อนหน้า
   - ราคาปัจจุบัน
   - เปอร์เซ็นต์ที่ลดลง
   - เวลาที่เกิดเหตุการณ์

## Project Structure

```
btc-alert-sign/
├── src/
│   ├── config.ts           # Configuration management
│   ├── priceService.ts     # BTC price fetching service
│   ├── alertService.ts     # Alert notification service
│   ├── priceMonitor.ts     # Main monitoring logic
│   └── index.ts           # Application entry point
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

## Example Output

```
🚀 Starting BTC Price Monitor...
📊 Checking price every 60 seconds
⚠️  Alert threshold: 5% price drop

[10:30:15] Current BTC Price: $42,350.50
[10:31:15] Current BTC Price: $42,280.20
   ↘️  Price dropped by 0.17% (below threshold)
[10:32:15] Current BTC Price: $40,100.00

============================================================
🚨 BTC PRICE ALERT! 🚨
============================================================
Timestamp: 10/24/2025, 10:32:15 AM
Previous Price: $42,280.20
Current Price:  $40,100.00
Price Drop:     5.16%

⚠️  Bitcoin price has dropped by 5.16%!
============================================================
```

## Technologies Used

- **TypeScript**: Type-safe JavaScript
- **Node.js**: Runtime environment
- **Axios**: HTTP client for API requests
- **dotenv**: Environment variable management

## API

ระบบใช้ [CoinGecko API](https://www.coingecko.com/en/api) ซึ่งเป็น Free API ที่ไม่ต้องการ API Key

## Future Enhancements

- เพิ่มการแจ้งเตือนผ่าน Email
- เพิ่มการแจ้งเตือนผ่าน LINE Notify
- เพิ่มการแจ้งเตือนผ่าน Webhook
- รองรับ Cryptocurrency อื่นๆ
- เพิ่มการบันทึกประวัติราคา
- Web Dashboard สำหรับดูสถิติ

## License

MIT

## Author

Created for BTC price monitoring and alerting system
