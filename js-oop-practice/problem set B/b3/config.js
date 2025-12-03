
export const API_URL = 'https://api.example.com';
export const TIMEOUT = 5000;

export default function createConfig(env = 'prod') {
  if (env === 'dev') {
    return {
      apiUrl: 'http://localhost:3000/api',
      timeout: 10000,
      debug: true
    };
  }

  return {
    apiUrl: 'https://production-api.example.com',
    timeout: TIMEOUT,
    debug: false
  };
}