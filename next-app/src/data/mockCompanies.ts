import {CompanyId} from "@/entities/ids";
import type {Company} from '@/entities';

export const mockCompanies: Company[] = [
    {
        id: 'company-1' as CompanyId,
        name: 'Яндекс',
        city: 'Москва',
        website: 'https://yandex.ru',
    },
    {
        id: 'company-2' as CompanyId,
        name: 'VK',
        city: 'Москва',
        website: 'https://vk.company',
    },
    {
        id: 'company-3' as CompanyId,
        name: 'Т-Банк',
        city: 'Москва',
        website: 'https://www.tbank.ru',
    },
    {
        id: 'company-4' as CompanyId,
        name: '2ГИС',
        city: 'Новосибирск',
        website: 'https://2gis.ru',
    },
    {
        id: 'company-5' as CompanyId,
        name: 'Авито',
        city: 'Москва',
        website: 'https://www.avito.ru',
    },
    {
        id: 'company-6' as CompanyId,
        name: 'Контур',
        city: 'Екатеринбург',
        website: 'https://kontur.ru',
    },
    {
        id: 'company-7' as CompanyId,
        name: 'Ozon',
        city: 'Москва',
        website: 'https://www.ozon.ru',
    },
    {
        id: 'company-8' as CompanyId,
        name: 'Сбер',
        city: 'Москва',
        website: 'https://www.sberbank.ru',
    },
    {
        id: 'company-9' as CompanyId,
        name: 'Kaspersky',
        city: 'Москва',
        website: 'https://www.kaspersky.ru',
    },
    {
        id: 'company-10' as CompanyId,
        name: 'Selectel',
        city: 'Санкт-Петербург',
        website: 'https://selectel.ru',
    },
];