import path from "node:path";
import fs from "node:fs/promises";

const filePath = path.join(
    process.cwd(),
    "..",
    "data",
    "users.json"
);

const fileContent = " {\"user1\":{\"name\": \"pradum kumar\",\"department\": \"cse\"},\"user2\" : {\"name\": \"Sandeep Kumar\",\"department\": \"it\"}}"

await fs.writeFile(filePath, fileContent);