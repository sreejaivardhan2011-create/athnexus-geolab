// GeoLab Router Module
// Client-side routing with hash-based navigation

class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.beforeHooks = [];
        this.afterHooks = [];
        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRouteChange());
        window.addEventListener('load', () => this.handleRouteChange());
    }

    addRoute(path, handler) {
        this.routes.set(path, handler);
    }

    addRoute(pattern, handler, isRegex = false) {
        if (isRegex) {
            this.routes.set(pattern, { handler, isRegex });
        } else {
            this.routes.set(path, handler);
        }
    }

    navigate(path, params = {}) {
        const hash = params ? 
            `#${path}?${new URLSearchParams(params).toString()}` : 
            `#${path}`;
        window.location.hash = hash;
    }

    getCurrentPath() {
        const hash = window.location.hash.slice(1);
        const [path, queryString] = hash.split('?');
        const params = new URLSearchParams(queryString);
        return { path, params: Object.fromEntries(params) };
    }

    async handleRouteChange() {
        const { path, params } = this.getCurrentPath();
        
        // Run before hooks
        for (const hook of this.beforeHooks) {
            await hook(path, params);
        }

        // Find matching route
        let handler = null;
        let routeParams = {};

        // Exact match first
        if (this.routes.has(path)) {
            handler = this.routes.get(path);
        } else {
            // Try regex patterns
            for (const [pattern, route] of this.routes) {
                if (route.isRegex) {
                    const match = path.match(pattern);
                    if (match) {
                        handler = route.handler;
                        routeParams = match.groups || {};
                        break;
                    }
                }
            }
        }

        if (handler) {
            this.currentRoute = { path, params: { ...params, ...routeParams } };
            try {
                if (typeof handler === 'function') {
                    await handler(this.currentRoute.params);
                }
            } catch (error) {
                console.error('Route handler error:', error);
                this.navigate('home');
            }
        } else {
            // 404 - navigate to home
            console.warn(`Route not found: ${path}`);
            this.navigate('home');
        }

        // Run after hooks
        for (const hook of this.afterHooks) {
            await hook(path, params);
        }
    }

    beforeEach(hook) {
        this.beforeHooks.push(hook);
    }

    afterEach(hook) {
        this.afterHooks.push(hook);
    }

    back() {
        window.history.back();
    }

    forward() {
        window.history.forward();
    }
}

const router = new Router();

export default router;
