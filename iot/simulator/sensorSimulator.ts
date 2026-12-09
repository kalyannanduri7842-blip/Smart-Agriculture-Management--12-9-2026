export function buildSimulatedTelemetry(deviceId = 'ESP32-SOIL-101', moisturePct = 24) {
  return {
    deviceId,
    moisturePct,
    temperatureC: 31.4,
    humidityPct: 58,
    soilPh: 6.5,
    waterLevelPct: 78,
    readingTimestamp: new Date().toISOString(),
    isSimulated: true,
  };
}
