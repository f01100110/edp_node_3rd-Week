const events = require('events');

const emitter = new events.EventEmitter();

emitter.on('login', function(user){
    console.log (`Node Event: ${user} has logged in.`);

});

emitter.emit('login', 'Posa_Bronny James');