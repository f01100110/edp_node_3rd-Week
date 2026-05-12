const { time } = require('console');
const events = require('events');
const door_emitter = new events.EventEmitter();

door_emitter.on('access', function(data){
    console.log('[' + data.time + ']: Access granted to user: ' + data.name);
});

 var counter = 0;
 var entries = 0;

 const security_timer = setInterval(function() {
    var person =  '';
 
    if(counter == 0) {
        person = 'Bronny James';
        counter = 1;
    }

    else if(counter == 1) {
        person = 'Blackie Lou';
        counter = 2;
    }

    else {
        person = 'Deri Maine';
        counter = 0;
    }

    door_emitter.emit('access', {
        name: person,
        time: new Date().toLocaleTimeString()
    });

    entries++;

    if(entries >= 5){
        console.log("System reached maximum entries. Stopping security system.");
        clearInterval(security_timer);
    }

}, 3000);