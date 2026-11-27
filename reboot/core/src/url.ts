import http from "node:http";

const server = http.createServer(
    (req, res) => {
        const hostHeader = req.headers.host;
        const host = Array.isArray(hostHeader)
            ? hostHeader[0]
            : (hostHeader ?? "localhost:3000");

        const requestUrl = req.url ?? "/";

        const url = new URL(
            requestUrl,
            `http://${host}`
        );

        if (
            req.method === "GET" &&
            url.pathname === "/search"
        ) {
            const query =
                url.searchParams.get("q");

            res.setHeader(
                "Content-Type",
                "application/json"
            );

            res.end(
                JSON.stringify({
                    query
                })
            );

            return;
        }

        res.statusCode = 404;
        res.end("Not Found");
    }
);

server.listen(3000);