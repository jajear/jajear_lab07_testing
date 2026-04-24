// thaiDate.js

function formatThaiDate(dateStr) {
    const thaiMonths = [
        'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน',
        'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม',
        'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];

    if (typeof dateStr !== 'string') {
        throw new Error('Invalid date format');
    }

    const parts = dateStr.split('-');
    if (parts.length !== 3) {
        throw new Error('Invalid date format');
    }

    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const day = parseInt(parts[2], 10);

    if (isNaN(year) || isNaN(month) || isNaN(day)) {
        throw new Error('Invalid date format');
    }
    if (month < 1 || month > 12) {
        throw new Error('Invalid month');
    }
    if (day < 1 || day > 31) {
        throw new Error('Invalid day');
    }

    const thaiYear = year + 543;
    const thaiMonth = thaiMonths[month - 1];

    return `${day} ${thaiMonth} พ.ศ. ${thaiYear}`;
}

module.exports = { formatThaiDate };