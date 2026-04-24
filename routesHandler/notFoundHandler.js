const handler ={};
handler.notFoundHandler = (requestProperties,callback)=>{
callback(404,{
  message :"your request was not found",
});
};
module.exports = handler;