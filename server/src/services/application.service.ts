import {ApplicationDto, CreateApplicationDto} from '../../../shared';
import {IApplicationRepository} from "../repositories/IApplicationRepository";

export class ApplicationService {
    constructor(
        private readonly repository: IApplicationRepository,
    ) {
    }

    async getAll(): Promise<ApplicationDto[]> {
        return this.repository.getAll();
    }

    async getById(id: string): Promise<ApplicationDto | undefined> {
        return this.repository.getById(id);
    }

    async create(data: CreateApplicationDto): Promise<ApplicationDto> {
        return this.repository.save(data);
    }

    async remove(id: string): Promise<void> {
        return this.repository.remove(id);
    }
}