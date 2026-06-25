const http = require('http');
const data = JSON.stringify({
    name: 'Test File',
    email: 'file@test.com',
    message: 'Hello from verification script'
});

const options = {
    hostname: '127.0.0.1',
    port: 5001,
    path: '/api/contact',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    let responseBody = '';
    res.on('data', (chunk) => responseBody += chunk);
    res.on('end', () => {
        console.log('Status Code:', res.statusCode);
        console.log('Response:', responseBody);
    });
});

req.on('error', (error) => {
    console.error('Error:', error.message);
});

req.write(data);
req.end();
