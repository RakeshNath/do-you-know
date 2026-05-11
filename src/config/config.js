/**
 * Centralized configuration loader
 * Loads from environment variables with fallbacks to properties.json
 */
import properties from '../constants/properties.json';

// Helper to get env variable or property value
const getConfig = (envKey, propertyPath) => {
  const envVar = process.env[envKey];
  return envVar !== undefined ? envVar : getPropertyByPath(properties, propertyPath);
};

// Helper to traverse nested object by dot notation path
const getPropertyByPath = (obj, path) => {
  return path.split('.').reduce((curr, prop) => curr?.[prop], obj);
};

const config = {
  // App Info
  appName: getConfig('REACT_APP_APP_NAME', 'app.name'),
  appTagline: getConfig('REACT_APP_BRAND_TAGLINE', 'app.tagline'),
  appVersion: getPropertyByPath(properties, 'app.version'),
  environment: process.env.REACT_APP_ENVIRONMENT || 'development',

  // API Configuration
  apiBaseUrl: process.env.REACT_APP_API_URL || properties.api.baseUrl,
  apiTimeout: parseInt(process.env.REACT_APP_DEFAULT_TIMEOUT_MS, 10) || properties.api.timeout,
  apiRetries: properties.api.retries,

  // Assets
  logoPath: process.env.REACT_APP_LOGO_PATH || properties.assets.logoPath,
  faviconPath: process.env.REACT_APP_FAVICON_PATH || properties.assets.faviconPath,

  // Authentication
  sessionStorageKey: process.env.REACT_APP_SESSION_STORAGE_KEY || properties.auth.sessionStorageKey,
  demoEmail: process.env.REACT_APP_DEMO_EMAIL || properties.auth.demoEmail,
  demoPassword: process.env.REACT_APP_DEMO_PASSWORD || properties.auth.demoPassword,
  enableRealAuth: process.env.REACT_APP_ENABLE_REAL_AUTH === 'true' || properties.auth.enableRealAuth,

  // UI Configuration
  maxGameCodeLength: parseInt(process.env.REACT_APP_MAX_GAME_CODE_LENGTH, 10) || properties.ui.maxGameCodeLength,
  defaultTimeoutMs: parseInt(process.env.REACT_APP_DEFAULT_TIMEOUT_MS, 10) || properties.ui.defaultTimeoutMs,
  enableProfilePage: process.env.REACT_APP_ENABLE_PROFILE_PAGE === 'true' || properties.ui.enableProfilePage,
  enableSettingsPage: process.env.REACT_APP_ENABLE_SETTINGS_PAGE === 'true' || properties.ui.enableSettingsPage,

  // Routes
  publicRoutes: properties.routes.public,
  protectedRoutes: properties.routes.protected,
  redirectAfterLogin: properties.routes.redirectAfterLogin,
  redirectAfterLogout: properties.routes.redirectAfterLogout,
};

export default config;
