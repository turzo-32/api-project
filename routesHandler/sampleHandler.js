const handler= {};
handler.sampleHandler= (requestProperties,callback)=>{
    console.log(requestProperties);
    callback(200,{
        message :'Sever is Running',
        method : requestProperties.method,
        query : requestProperties.queryStringObject,
    });
  
};
module.exports = handler;