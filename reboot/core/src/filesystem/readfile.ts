import fs from "node:fs/promises";
import path from "node:path";

const filePath = path.join(
    process.cwd(),
    "..",
    "data",
    "users.json"
)

const data = await fs.readFile(
    filePath,
    "utf8"
);

const jsondata = JSON.parse(data);  

console.log(jsondata)