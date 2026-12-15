import {ApiApplicationRepository} from "./api-application.repository";
import {ApplicationRepository} from "./application.repository.interface";
import {InMemoryApplicationRepository} from "./in-memory-application.repository";

const apiUrl = process.env.API_URL;

export const repository: ApplicationRepository = apiUrl
    ? new ApiApplicationRepository(apiUrl)
    : new InMemoryApplicationRepository();
