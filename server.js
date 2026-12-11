const { createServer } = require('node:http');

// Waline fetches the OAuth provider list on every request.
process.env.OAUTH_URL ||= `data:application/json,${encodeURIComponent('{"services":[]}')}`;

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 8360);
const server = createServer(require('./index.cjs'));

server.listen(port, host, () => {
  const { port: listeningPort } = server.address();
  const urlHost = host.includes(':') ? `[${host}]` : host;
  console.log(`Waline listening on http://${urlHost}:${listeningPort}`);
});
