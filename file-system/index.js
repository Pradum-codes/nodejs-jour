import * as fs from 'node:fs/promises';

async function main() {
    try {
        await fs.appendFile('test.txt', 'This is some data\n');
        console.log('Data appended successfully');
    } catch (err) {
        console.error(err);
    }
}

main();