import http from 'http'
import fs from 'fs';

http.createServer((req,res) => {

    let path;
    
    switch(req.url) {
        case '/':
            path = 'index.html';
            break;
        case '/about':
            path = 'about.html';
            break;
        case '/contact':
            path = 'contact.html';
            break;
        default:
            path = '404.html';
    }

    fs.readFile(path, 'utf8', (err, data) => {
        if (err) {
            res.writeHead(404, {'Content-Type': 'text/plain'});
            res.write('404 Not Found');
            return res.end();
        }
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write(data);
    });
}).listen(8080);
