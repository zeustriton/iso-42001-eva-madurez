const { https } = require('firebase-functions');
const { default: next } = require('next');

const nextjsServer = next({
  dev: false,
  conf: {
    distDir: '.next',
    images: {
      domains: ['localhost']
    }
  }
});

const nextjsHandle = nextjsServer.getRequestHandler();

exports.nextServer = https.onRequest((request, response) => {
  return nextjsServer.prepare().then(() => {
    return nextjsHandle(request, response);
  });
});