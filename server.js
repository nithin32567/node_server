const http = require('http');
const fs = require('fs');
const path = require('path');

PORT = 4000;


console.log(__dirname)
let htmlPath = path.join(__dirname, 'public', 'index.html');
console.log(htmlPath)

const server = http.createServer((req, res) => {

    // console.log(req)

    let filePath = ''

    // localhost :3000
    if (req.url === '/') {
        filePath = path.join(__dirname, 'public', 'index.html');

    } else {
        filePath = path.join(__dirname, 'public', req.url);
    }
    const extName = path.extname(filePath);
    console.log(extName)
    let contentType = 'text/html';

    switch (extName) {
        case '.css':
            contentType = 'text/css';
            break;

        case '.js':
            contentType = 'text/javascript';
            break;

        case '.json':
            contentType = 'application/json';
            break;

        case '.png':
            contentType = 'image/png';
            break;

        case '.jpg':
            contentType = 'image/jpeg';
            break;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' })
            res.end('<h1>404 Not Found</h1>')
        } else {
            res.writeHead(200, { 'Content-Type': contentType })
            res.end(data)
        }
    })




})


server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})