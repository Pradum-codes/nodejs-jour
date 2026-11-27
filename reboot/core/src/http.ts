import http from "node:http";

const server = http.createServer((req, res) => {
    if (
        req.method === "GET" &&
        req.url === "/"
    ) {
        res.statusCode = 200;
        res.setHeader(
            "Content-Type",
            "text/plain"
        );

        res.end("Welcome to the API");
        return;
    }

    if (
        req.method === "GET" &&
        req.url === "/users"
    ) {
        const users = [
            {
                id: 1,
                name: "Pradum"
            }
        ];

        res.statusCode = 200;
        res.setHeader(
            "Content-Type",
            "application/json"
        );

        res.end(JSON.stringify(users));
        return;
    }

    res.statusCode = 404;
    res.setHeader(
        "Content-Type",
        "text/plain"
    );

    res.end("Not Found");
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});