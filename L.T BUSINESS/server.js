const express = require('express');
const WebSocket = require('ws');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const WS_PORT = process.env.WS_PORT || 8080;
const wss = new WebSocket.Server({ port: WS_PORT });

wss.on('connection', ws => {
    console.log('Client connected');

    ws.on('message', message => {
        try {
            const signal = JSON.parse(message);
            if(signal.type === "manual") {
                wss.clients.forEach(client => {
                    if(client.readyState === WebSocket.OPEN) {
                        client.send(JSON.stringify(signal));
                    }
                });
            }
        } catch(err) {
            console.log("Invalid message", err);
        }
    });
});
