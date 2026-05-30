const http = require('http');
const os = require('os');

const hostname = '0.0.0.0';
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const currentTime = new Date();

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');

    res.end(`
        <html>
            <body style="font-family: Arial; text-align:center; margin-top:50px;">
                <h1>🚀 Node.js App on Elastic Beanstalk</h1>
                <p>Server Time: ${currentTime}</p>
                <p>Hostname: ${os.hostname()}</p>
            </body>
        </html>
    `);
});

server.listen(port, hostname, () => {
    console.log(`Server running on port ${port}`);
});
