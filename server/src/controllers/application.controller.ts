import {FastifyReply, FastifyRequest} from "fastify";
import {CreateApplicationDto} from "../../../shared";
import {ApplicationService} from "../services/application.service";

export class ApplicationController {
    constructor(
        private readonly service: ApplicationService,
    ) {
    }

    getAll = async (_: FastifyRequest, reply: FastifyReply) => {
        const applications = await this.service.getAll();

        return reply.send(applications);
    };

    getById = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
        const {id} = request.params;
        const application = await this.service.getById(id);

        if (!application)
            return reply.code(404).send({message: 'Application not found'});

        return reply.send(application);
    };

    create = async (request: FastifyRequest<{ Body: CreateApplicationDto }>, reply: FastifyReply) => {
        const application = await this.service.create(request.body);

        return reply.code(201).send(application);
    };

    remove = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
        const {id} = request.params;
        const application = await this.service.getById(id);

        if (!application)
            return reply.code(404).send({message: 'Application not found',});

        await this.service.remove(id);

        return reply.code(204).send();
    };
}