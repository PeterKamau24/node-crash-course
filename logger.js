const EventEmitter = require('events');

const { v4: uuidv4 } = require('uuid');

console.log(uuidv4());

 class Logger extends EventEmitter {
    log(message) {
        // Call event
        this.emit('message', { id: uuidv4(), message });
    }
}

//dule.exports = Logger;
const Logger = require('./logger');

const logger = new Logger();

logger.on('message', data => console.log('Called Listener', data));

logger.log('Hello World');