import {FastifyInstance} from "fastify";
import {ApplicationService} from "../../services/application.service.js";
import {ApplicationController} from "../../controllers/application.controller.js";
import {InMemoryApplicationRepository} from "../../repositories/application/in-memory-application.repository.js";

export async function applicationsRoutes(app: FastifyInstance) {
    const repository = new InMemoryApplicationRepository();
    const service = new ApplicationService(repository);
    const controller = new ApplicationController(service);

    app.get('/applications', controller.getAll);
    app.get('/applications/:id', controller.getById);
    app.post('/applications', controller.create);
    app.delete('/applications/:id', controller.remove);
    app.patch('/applications/:id/status', controller.updateStatus);
}