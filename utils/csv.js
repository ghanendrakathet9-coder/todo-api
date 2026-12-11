
function todosToCsv(todos) {
    const headers = [
        'id',
        'title',
        'description',
        'state',
        'dueDate',
        'createdAt',
        'updatedAt'
    ];

    const escapeCsvValue = (value) => {
        if (value === null || value === undefined) {
            return '';
        }

        const text = String(value);
        return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = todos.map(todo =>
        headers.map(header => escapeCsvValue(todo[header])).join(',')
    );

    return [
        headers.join(','),
        ...rows
    ].join('\n');
}

module.exports = todosToCsv;
