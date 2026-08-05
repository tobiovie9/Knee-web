const http = require('node:http');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

const port = Number.parseInt(process.env.PORT || '3000', 10);
const publicDirectory = path.join(__dirname, 'public');

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
};

const server = http.createServer(async (request, response) => {
  const requestPath = request.url === '/' ? '/index.html' : request.url;
  const filePath = path.resolve(publicDirectory, `.${requestPath}`);

  if (!filePath.startsWith(`${publicDirectory}${path.sep}`)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  try {
    const body = await readFile(filePath);
    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(filePath)] || 'application/octet-stream',
    });
    response.end(body);
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error(error);
    }
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Knee development server listening on http://0.0.0.0:${port}`);
});
