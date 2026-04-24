
const requestHandler = require('./handler/requestHandler');

const app = (req,res)=>{
  requestHandler.handlerRequest(req,res);
};
module.exports = app;

