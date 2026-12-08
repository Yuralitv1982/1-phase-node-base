// @ts-check
// Environment: drill-22-32
// RAM-mode: ACTIVE

console.log('Environment initialized from scratch in RAM!');

function buildConfiguration(rawConfig = {}) {
  const {
    dbHost = 'localhost',
    dbPort,
    features = {}

  } = rawConfig;

  const port = dbPort ?? 5432;

  const enableCache = features.cache ?? true;

  const maxRetries = features.retries ?? 3;

  return {
    host: dbHost,
    port: port,
    enableCache: enableCache,
    maxRetries: maxRetries

  };
}

const incomingPayload = {
  dpPort: 0,
  features: {
    cache: false,
    retreis: null

  }
};

const finalConfig = buildConfiguration(incomingPayload);

console.log(finalConfig)
