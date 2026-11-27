import EventEmitter from "node:events"

const eventEmitter: EventEmitter = new EventEmitter();

eventEmitter.once('start', () => {
    console.log("Start Event")
})

eventEmitter.on('count-invoked', (num) => {
    console.log(`Emitted ${num}`)
})
eventEmitter.emit('start')

let count = 0;
setInterval(() => {
    count++;
    eventEmitter.emit(
        'count-invoked',
        count
    )
    eventEmitter.emit('start')
}, 1000)
