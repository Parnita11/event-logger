const logger = require("./logger");

function runApp() {
    logger.logEvent("Application started", "info");
    logger.logEvent("User logged in", "success");
}

runApp();