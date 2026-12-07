import { createServer } from 'node:http';

export function createApp() {
  return createServer((request, response) => {
    response.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET' });
      response.end(JSON.stringify({ error: 'Method not allowed' }));
      return;
    }

    switch (request.url) {
      case '/':
        response.end(JSON.stringify({ message: 'CodeQL advanced setup demo' }));
        break;
      case '/health':
        response.end(JSON.stringify({ status: 'ok' }));
        break;
      case '/hello':
        response.end(JSON.stringify({ message: 'Hello, world!' }));
        break;
      default:
        response.writeHead(404);
        response.end(JSON.stringify({ error: 'Not found' }));
    }
  });
}
