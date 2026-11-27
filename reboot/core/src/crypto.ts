import crypto from "node:crypto";

const hash = crypto
    .createHash("sha256")
    .update("Hello")
    .digest("hex");

console.log(hash);