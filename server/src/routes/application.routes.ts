import {FastifyInstance} from "fastify";
import {ApplicationController} from "../controllers/application.controller";
import {ApplicationService} from "../services/application.service";
import {InMemoryApplicationRepository} from "../repositories/application.repository";

export async function applicationRoutes(app: FastifyInstance) {
    const repository = new InMemoryApplicationRepository();
    const service = new ApplicationService(repository);
    const controller = new ApplicationController(service);

    app.get('/applications', controller.getAll);
    app.get('/applications/:id', controller.getById);
    app.post('/applications', controller.create);
    app.delete('/applications/:id', controller.remove);
    app.patch('/applications/:id/status', controller.updateStatus);
}