class Product {
    constructor(id, name, type, origin, productionDate) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.origin = origin;
        this.productionDate = productionDate;
        this.batches = {};
    }
    
    addBatch(batchNumber, quantity, initialLocation) {
        this.batches[batchNumber] = {
            quantity,
            currentLocation: initialLocation,
            history: [{
                timestamp: Date.now(),
                location: initialLocation,
                event: 'Production'
            }]
        };
    }
    
    recordMovement(batchNumber, newLocation, event) {
        if (!this.batches[batchNumber]) {
            throw new Error('Batch not found');
        }
        
        this.batches[batchNumber].currentLocation = newLocation;
        this.batches[batchNumber].history.push({
            timestamp: Date.now(),
            location: newLocation,
            event: event || 'Movement'
        });
    }
    
    getBatchHistory(batchNumber) {
        return this.batches[batchNumber] ? this.batches[batchNumber].history : null;
    }
}

module.exports = Product;