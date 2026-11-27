let buffer = Buffer.from("Hello This is Pradum");
console.log(buffer);
// Converting Buffer to String
console.log(buffer.toString())

// Buffer Indexes
buffer = Buffer.from("ABC");
console.log(buffer[0]); // A
console.log(buffer[1]); // B
console.log(buffer[2]); // C

// buffer values are bytes
buffer = Buffer.from([65, 66, 67]);
console.log(buffer.toString()) // ABC

// We can also initialize the buffer with some initilal value or allocate size
const buffer_alloc = Buffer.alloc(10);
console.log(buffer_alloc) // <Buffer 00 00 00 00 00 00 00 00 00 00>

const buffer_alloc_with_initial = Buffer.alloc(10, 65);
console.log(buffer_alloc_with_initial) // <Buffer 41 41 41 41 41 41 41 41 41 41>
console.log(buffer_alloc_with_initial.toString()) // AAAAAAAAAA


