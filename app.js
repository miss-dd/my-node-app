const http = require('http');
const os = require('os');

const hostname = '0.0.0.0';
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const currentTime = new Date();

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');

    res.end(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>My Vercel-Style Node App</title>
        <style>
            body {
                margin: 0;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
                    Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
                background: linear-gradient(135deg, #0f172a, #1e293b);
                color: #e2e8f0;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
            }

            .container {
                background: rgba(255, 255, 255, 0.05);
                border: 1px solid rgba(255, 255, 255, 0.1);
                padding: 40px;
                border-radius: 16px;
                text-align: center;
                box-shadow: 0 10px 40px rgba(0,0,0,0.4);
                backdrop-filter: blur(10px);
                max-width: 500px;
            }

            h1 {
                font-size: 28px;
                margin-bottom: 10px;
                color: #60a5fa;
            }

            p {
                margin: 8px 0;
                font-size: 14px;
                opacity: 0.85;
            }

            .badge {
                display: inline-block;
                margin-top: 15px;
                padding: 6px 12px;
                background: #22c55e;
                color: black;
                border-radius: 999px;
                font-size: 12px;
                font-weight: bold;
            }

            .footer {
                margin-top: 20px;
                font-size: 12px;
                opacity: 0.6;
            }
        </style>
    </head>

    <body>
        <div class="container">
            <h1>🚀 My Node App</h1>
            <p>Deployed like Vercel, running on AWS</p>

            <p><strong>Server Time:</strong> ${currentTime}</p>
            <p><strong>Hostname:</strong> ${os.hostname()}</p>
            <p><strong>Environment Port:</strong> ${port}</p>

            <div class="badge">LIVE</div>

            <div class="footer">
                Built with Node.js • Deployed on Elastic Beanstalk
            </div>
        </div>
    </body>
    </html>
    `);
});

server.listen(port, hostname, () => {
    console.log(`Server running on port ${port}`);
});
