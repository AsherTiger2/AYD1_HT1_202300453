
const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (req.method === "GET" && req.url === "/api/favoritos") {

        res.statusCode = 200;

        res.end(JSON.stringify({
            nombre: "Asher Frederick Mash Pineda",
            album_favorito: "Ultra Sodade - 2025"
        }, null, 2));

    } else {

        res.statusCode = 404;

        res.end(JSON.stringify({
            mensaje: "Ruta no encontrada"
        }));

    }
});

server.listen(PORT, () => {
    console.log(`API ejecutandose en http://localhost:${PORT}/api/favoritos`);
});
