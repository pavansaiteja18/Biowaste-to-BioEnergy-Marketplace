export function validateSupplyChainData(data) {
    const requiredFields = ['productId', 'batchNumber', 'origin', 'destination'];
    const errors = [];
    
    requiredFields.forEach(field => {
        if (!data[field]) {
            errors.push(`Missing required field: ${field}`);
        }
    });
    
    if (data.temperature && (data.temperature < -50 || data.temperature > 100)) {
        errors.push('Temperature out of valid range (-50 to 100)');
    }
    
    if (data.humidity && (data.humidity < 0 || data.humidity > 100)) {
        errors.push('Humidity out of valid range (0 to 100)');
    }
    
    return errors.length === 0 ? null : errors;
}

export function formatProductHistory(history) {
    return history.map(item => ({
        timestamp: new Date(item.timestamp).toISOString(),
        location: item.transaction.data.location || 'Unknown',
        status: item.transaction.data.status || 'Recorded',
        actor: item.transaction.fromAddress,
        block: item.blockIndex
    }));
}

// Alternative if you prefer named exports:
// export { validateSupplyChainData, formatProductHistory };