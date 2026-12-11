
const allowedStates = ['todo', 'doing', 'done'];

function isValidDate(value) {
    return typeof value === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(value) &&
        !isNaN(Date.parse(value)) &&
        new Date(value).toISOString().startsWith(value);
}

function isValidState(state) {
    return allowedStates.includes(state);
}

function isValidTitle(title) {
    return typeof title === 'string' && title.trim() !== '';
}

module.exports = {
    isValidDate,
    isValidState,
    isValidTitle
};
