import type {CompanyId, VacancyId} from "@/entities/ids.ts";

type WorkFormat = 'remote' | 'office' | 'hybrid';

interface SalaryRange {
    from: number,
    to: number,
    currency: string,
}

export interface Vacancy {
    id: VacancyId,
    companyId: CompanyId,
    position: string,
    salaryRange?: SalaryRange,
    workFormat: WorkFormat,
    url: string,
}