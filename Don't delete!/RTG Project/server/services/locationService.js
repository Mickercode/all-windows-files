// SSE connection manager for real-time delivery tracking

// Map of deliveryId -> Set of SSE response objects
const connections = new Map();

function addConnection(deliveryId, res) {
    if (!connections.has(deliveryId)) {
        connections.set(deliveryId, new Set());
    }
    connections.get(deliveryId).add(res);

    // Clean up on client disconnect
    res.on('close', () => {
        const set = connections.get(deliveryId);
        if (set) {
            set.delete(res);
            if (set.size === 0) {
                connections.delete(deliveryId);
            }
        }
    });
}

function broadcast(deliveryId, data) {
    const set = connections.get(deliveryId);
    if (!set) return;

    const message = `data: ${JSON.stringify(data)}\n\n`;
    for (const res of set) {
        res.write(message);
    }
}

function getConnectionCount(deliveryId) {
    const set = connections.get(deliveryId);
    return set ? set.size : 0;
}

module.exports = { addConnection, broadcast, getConnectionCount };
