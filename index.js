// -----------------------------------------------------------------------------
// Entry point of the Gladys external integration.
//
// Environment variables provided by the Gladys supervisor to the container:
//   - GLADYS_HOST_API_URL         (host API URL)
//   - GLADYS_INTEGRATION_TOKEN    (integration-scoped JWT)
//   - GLADYS_INTEGRATION_SELECTOR (integration identifier)
// The SDK reads them automatically: `new GladysIntegration()` is enough.
// -----------------------------------------------------------------------------

import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from './src/config.js';
import { chatCompletion } from './src/deepinfra.js';

const gladys = new GladysIntegration();

// Current configuration (hot-reloaded via onConfigUpdated).
let config = normalizeConfig();

// Every AI request of the Gladys instance reaches this handler.
gladys.onAiChat((request) => {
  logger.info(`onAiChat <- purpose=${request.purpose ?? 'chat'}`);
  return chatCompletion(request, config);
});

async function reportStatus() {
  if (config.api_key) {
    await gladys.setConnectionStatus(true);
  } else {
    await gladys.setConnectionStatus(false, {
      en: 'Enter your DeepInfra API key in the configuration.',
      fr: "Saisissez votre clé d'API DeepInfra dans la configuration.",
      de: 'Geben Sie Ihren DeepInfra-API-Schlüssel in der Konfiguration ein.',
      es: 'Introduzca su clave de API de DeepInfra en la configuración.',
    });
  }
}

gladys.onConfigUpdated(async (newConfig) => {
  logger.info('onConfigUpdated -> new configuration received');
  config = normalizeConfig(newConfig);
  await reportStatus();
});

gladys.on('connected', async () => {
  try {
    config = normalizeConfig(await gladys.getConfig());
    await reportStatus();
  } catch (err) {
    logger.error('Post-connection initialization failed', err);
  }
});

gladys.handleShutdown((signal) => {
  logger.info(`Received ${signal} -> graceful shutdown`);
});

logger.info('Starting the DeepInfra integration...');
gladys.connect().catch((err) => {
  logger.error('Initial connection failed', err);
  process.exit(1);
});
