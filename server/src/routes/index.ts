import {FastifyInstance} from "fastify";
import {applicationsRoutes} from "./applications/applications.routes.js";

export async function routes(app: FastifyInstance) {
    app.register(applicationsRoutes, {
        prefix: '/api',
    });
}