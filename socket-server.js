const { Server } = require('socket.io');
const http = require('http');

const server = http.createServer();
const io = new Server(server, {
    cors: {
        origin: '*', // Allow all origins for dev
        methods: ['GET', 'POST'],
    },
});

// Mock market data generator
const materials = [
    { symbol: 'Li', name: 'Lityum', price: 14200.0, trend: 'down' },
    { symbol: 'Cu', name: 'Bakır', price: 9234.5, trend: 'up' },
    { symbol: 'Co', name: 'Kobalt', price: 28500.0, trend: 'stable' },
    { symbol: 'Ni', name: 'Nikel', price: 16890.0, trend: 'up' },
    { symbol: 'U', name: 'Uranyum', price: 102.45, trend: 'up' },
    { symbol: 'Au', name: 'Altın', price: 2156.8, trend: 'up' },
];

function generateFluctuation(price) {
    const change = price * 0.002 * (Math.random() - 0.5); // 0.2% fluctuation
    return Number((price + change).toFixed(2));
}

io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Send initial data
    socket.emit('market-update', materials);

    // Send updates every 3 seconds
    const interval = setInterval(() => {
        const updatedMaterials = materials.map((m) => {
            const newPrice = generateFluctuation(m.price);
            m.price = newPrice;
            m.change = ((newPrice - m.price) / m.price) * 100;
            return m;
        });

        socket.emit('market-update', updatedMaterials);
    }, 3000);

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
        clearInterval(interval);
    });
});

const PORT = 4000;
server.listen(PORT, () => {
    console.log(`WebSocket server running on port ${PORT}`);
});
