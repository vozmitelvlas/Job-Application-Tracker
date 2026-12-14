import {Application, CreateApplication} from "@/entities";
import {ApplicationId} from "@/entities/ids";
import {ApplicationRepository} from "@/repositories/application/application.repository.interface";
import {toApplication, toCreateApplicationDto} from "@/shared";

class ApiApplicationRepository implements ApplicationRepository {
    async getAll(): Promise<Application[]> {
        const res = await fetch('http://localhost:3001/api/applications');

        const applicationsDto = await res.json();

        return applicationsDto.map(toApplication);
    }

    async getById(id: ApplicationId): Promise<Application | undefined> {
        const res = await fetch(`http://localhost:3001/api/applications/${id}`);

        const applicationDto = await res.json();

        return toApplication(applicationDto);
    }

    async save(app: CreateApplication): Promise<void> {

        const dto = toCreateApplicationDto(app);

        await fetch(`http://localhost:3001/api/applications`, {
            method: 'POST',
            headers: {
                "Content-Type": 'application/json'
            },
            body: JSON.stringify(dto)
        });
    }

    async remove(id: ApplicationId): Promise<void> {
        await fetch(`http://localhost:3001/api/applications/${id}`);
    }
}

export const apiApplicationRepository = new ApiApplicationRepository();