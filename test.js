// test.js – run with `node test.js`
const { execSync } = require('child_process');
console.log('🧪 Simulating a patient saying “I took it”…');
execSync(`curl -X POST http://127.0.0.1:59062/webhook/whatsapp \
  -d '{"chatId":123,"userId":"p42","text":"I took it"}'`, {stdio: 'inherit'});
console.log('✅ Done – check OpenClaw logs and Anyway trace.');