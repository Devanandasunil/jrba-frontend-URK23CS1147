const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const port = 4173;

const mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".webp": "image/webp"
};

const server = http.createServer((req, res) => {
    let requestedPath = decodeURIComponent(req.url.split("?")[0]);

    if (requestedPath === "/") {
        requestedPath = "/index.html";
    }

    const filePath = path.resolve(root, "." + requestedPath);

    if (!filePath.startsWith(root + path.sep) && filePath !== root) {
        res.writeHead(403);
        return res.end("Forbidden");
    }

    fs.readFile(filePath, (error, data) => {
        if (error) {
            res.writeHead(404);
            return res.end("File not found");
        }

        const contentType =
            mimeTypes[path.extname(filePath).toLowerCase()] ||
            "application/octet-stream";

        res.writeHead(200, { "Content-Type": contentType });
        res.end(data);
    });
});

server.listen(port, "127.0.0.1", () => {
    console.log(`Store running at http://127.0.0.1:${port}`);
});