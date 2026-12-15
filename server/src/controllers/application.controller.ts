import {FastifyReply, FastifyRequest} from "fastify";
import {ApplicationService} from "../services/application.service.js";
import {
    ApplicationStatusSchema,
    CreateApplicationDto,
    CreateApplicationSchema,
    IdApplicationSchema
} from "../../../shared/index.js";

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
        const {id} = IdApplicationSchema.parse(request.params);
        if (!id)
            return reply.code(400).send({message: 'ID is required'});

        const application = await this.service.getById(id);
        if (!application)
            return reply.code(404).send({message: 'Application not found'});

        return reply.send(application);
    };

    create = async (request: FastifyRequest<{ Body: CreateApplicationDto }>, reply: FastifyReply) => {
        const result = CreateApplicationSchema.safeParse(request.body);

        if (!result.success)
            return reply.code(400).send({
                message: 'Validation error',
                errors: result.error.issues,
            });

        const application = await this.service.create(result.data);

        return reply.code(201).send(application);
    };

    remove = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
        const {id} = IdApplicationSchema.parse(request.params);
        if (!id)
            return reply.code(400).send({message: 'ID is required'});

        const application = await this.service.getById(id);
        if (!application)
            return reply.code(404).send({message: 'Application not found',});

        await this.service.remove(id);
        return reply.code(204).send();
    };

    updateStatus = async (request: FastifyRequest<{ Params: { id: string }; Body: unknown }>, reply: FastifyReply) => {
        const {id} = IdApplicationSchema.parse(request.params);
        if (!id)
            return reply.code(400).send({message: 'ID is required'});

        const result = ApplicationStatusSchema.safeParse(request.body);
        if (!result.success)
            return reply.code(400).send({
                message: 'Validation error',
                errors: result.error.issues,
            });

        const updateResult = await this.service.updateStatus(request.params.id, result.data);
        if (!updateResult.success)
            return reply.code(404).send({message: 'Application not found'});

        return reply.code(200).send(updateResult.application);
    };
}