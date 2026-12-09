import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: Number(process.env.PORT || 8094),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5182',
  aiServiceUrl: process.env.AI_SERVICE_URL || 'http://localhost:8001',
  mongoUri: process.env.MONGO_URI || '',
  redisUrl: process.env.REDIS_URL || '',
  mqttBrokerUrl: process.env.MQTT_BROKER_URL || '',
  weatherApiKey: process.env.WEATHER_API_KEY || '',
  mandiApiKey: process.env.MANDI_API_KEY || '',
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || 'agricore-dev-access-secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'agricore-dev-refresh-secret',
  jwtAccessExpiresIn: '2h',
  jwtRefreshExpiresIn: '7d',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || 'agricore_sandbox_secret_key',
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
};
