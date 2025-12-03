// app.js
import createConfig, { API_URL, TIMEOUT } from './config.js';

console.log('Default API_URL:', API_URL);     // https://api.example.com
console.log('Default TIMEOUT:', TIMEOUT);     // 5000

const devConfig = createConfig('dev');
console.log('Dev config:', devConfig);
// { apiUrl: 'http://localhost:3000/api', timeout: 10000, debug: true }