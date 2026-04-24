const {sampleHandler} = require('./routesHandler/sampleHandler');
const routes = {
    //key : function as value which is gonna invoked!
    "":sampleHandler,
    sample: sampleHandler,
    
};
//  routes.sample();
//  routes.notFound();
module.exports = routes;