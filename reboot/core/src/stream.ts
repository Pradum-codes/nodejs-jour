import fs from "node:fs";

const fstream = fs.createReadStream("large.txt");
const outstream = fs.createWriteStream("output.txt");

fstream.on("data", (chunk) => {
	outstream.write(chunk);
})


fstream.on("end", () => {
	outstream.end();
	console.log("Stream Ended");
})