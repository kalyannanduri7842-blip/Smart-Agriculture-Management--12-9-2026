export interface SensorTelemetryPayload {
  deviceId: string;
  moisturePct: number;
  temperatureC: number;
  humidityPct: number;
  soilPh?: number;
  waterLevelPct?: number;
  readingTimestamp: string;
  isSimulated: boolean;
}

export function parseMqttMessage(topic: string, rawJson: string): SensorTelemetryPayload {
  const parts = topic.split('/');
  const parsed = JSON.parse(rawJson) as Partial<SensorTelemetryPayload>;
  return {
    deviceId: parsed.deviceId || parts[parts.length - 1] || 'ESP32-UNKNOWN',
    moisturePct: Number(parsed.moisturePct ?? 30),
    temperatureC: Number(parsed.temperatureC ?? 28),
    humidityPct: Number(parsed.humidityPct ?? 65),
    soilPh: parsed.soilPh,
    waterLevelPct: parsed.waterLevelPct,
    readingTimestamp: parsed.readingTimestamp || new Date().toISOString(),
    isSimulated: Boolean(parsed.isSimulated ?? false),
  };
}
