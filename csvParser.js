// csvParser.js

function parseCsvLine(line, delimiter = ',') {
    if (typeof line !== 'string') {
        throw new Error('Input must be a string');
    }

    if (line.trim().length === 0) {
        return [];
    }

    const result = [];
    let current = '';
    let inQuotes = false;

    for (const char of line) {
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === delimiter && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }

    result.push(current.trim());
    return result;
}

module.exports = { parseCsvLine };