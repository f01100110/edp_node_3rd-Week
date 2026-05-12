const events = require('events');

const logger_emitter = new events.EventEmitter();

logger_emitter.on('save', function(){
    console.log (`Listener A: Saving to Database...`);

});

logger_emitter.on('save', function(){
    console.log (`Listener B: Updating UI status...`);

});

logger_emitter.emit('save');