const events = require('events');

const orderSystem = new events.EventEmitter();

orderSystem.on('order', function(orderNumber){
    console.log(`Order #[ ${orderNumber} ] is ready! Please pick it up at the counter.`);
});

orderSystem.emit('order', '1');   
orderSystem.emit('order', '2');
orderSystem.emit('order', '3');