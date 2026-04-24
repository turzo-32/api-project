const { StringDecoder } = require('string_decoder');
const url = require('url');
const routes = require('../routes');
const {notFoundHandler} = require('../routesHandler/notFoundHandler');

const requestHandler = {};
requestHandler.handlerRequest = (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const trimmedPath = path.replace(/^\/+|\/+$/g, '');
  const method = req.method.toLowerCase();
  const queryStringObject = parsedUrl.query;
  const headersObject = req.headers;
 
  const requestProperties = {
    parsedUrl,
    path,
    trimmedPath,
    method,
    queryStringObject,
    headersObject,
  };

  const decoder = new StringDecoder('utf-8');
  let realData = '';
   //data আসবে → শেষ হবে → handler call → response
  //collecting data 
    req.on('data', (buffer) => {
    realData += decoder.write(buffer);
  });
  
// data asha shes holo
  req.on('end', () => {
    realData += decoder.end();//end of data
    //handler call korchi
    requestProperties.body = realData;
    const choosenHandler = routes[trimmedPath]? routes[trimmedPath]: notFoundHandler;
    // respose pathacchi
    choosenHandler(requestProperties,(statusCode,payload)=>{
      statusCode = typeof(statusCode)==='number'? statusCode:500;
      payload = typeof(payload) ==='object'? payload : {};
      const payloadStrng = JSON.stringify(payload);
      res.writeHead(statusCode);
      res.end(payloadStrng);
    });
  });
};
module.exports = requestHandler;