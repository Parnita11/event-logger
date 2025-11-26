function logEvent(message, level = "info") {
    console.log(`[${new Date().toISOString()}] EVENT: ${message}`);

}

module.exports = { logEvent };