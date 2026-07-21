"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const config_1 = require("./config");
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const users_routes_1 = __importDefault(require("./modules/users/users.routes"));
const projects_routes_1 = __importDefault(require("./modules/projects/projects.routes"));
const tasks_routes_1 = __importDefault(require("./modules/tasks/tasks.routes"));
const comments_routes_1 = __importDefault(require("./modules/comments/comments.routes"));
const notifications_routes_1 = __importDefault(require("./modules/notifications/notifications.routes"));
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/users', users_routes_1.default);
app.use('/api/projects', projects_routes_1.default);
app.use('/api/tasks', tasks_routes_1.default);
app.use('/api/comments', comments_routes_1.default);
app.use('/api/notifications', notifications_routes_1.default);
// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});
// Start server
app.listen(config_1.config.port, () => {
    console.log(`Server running on port ${config_1.config.port}`);
});
exports.default = app;
//# sourceMappingURL=index.js.map