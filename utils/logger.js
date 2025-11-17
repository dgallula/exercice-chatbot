// utils/logger.js
const time = () => new Date().toISOString();

const info = (...args) => console.log('[info]', time(), ...args);
const warn = (...args) => console.warn('[warn]', time(), ...args);
const error = (...args) => console.error('[error]', time(), ...args);

export default { info, warn, error };
