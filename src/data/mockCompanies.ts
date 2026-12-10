import {CompanyId} from "@/entities/ids";
import type {Company} from '@/entities';

export const mockCompanies: Company[] = [
    {
        id: '1' as CompanyId,
        name: 'Яндекс',
        city: 'Москва',
        website: 'https://yandex.ru',
        logoUrl: '/images/companies/yandex.svg',
    },
    {
        id: '2' as CompanyId,
        name: 'VK',
        city: 'Москва',
        website: 'https://vk.company',
        logoUrl: '/images/companies/vk.svg',
    },
    {
        id: '3' as CompanyId,
        name: 'Т-Банк',
        city: 'Москва',
        website: 'https://www.tbank.ru',
        logoUrl: '/images/companies/t-bank.svg',
    },
    {
        id: '4' as CompanyId,
        name: '2ГИС',
        city: 'Новосибирск',
        website: 'https://2gis.ru',
        logoUrl: '/images/companies/2gis.svg',
    },
    {
        id: '5' as CompanyId,
        name: 'Авито',
        city: 'Москва',
        website: 'https://www.avito.ru',
        logoUrl: '/images/companies/avito.svg',
    },
    {
        id: '6' as CompanyId,
        name: 'Контур',
        city: 'Екатеринбург',
        website: 'https://kontur.ru',
        logoUrl: '/images/companies/kontur-32.svg',
    },
    {
        id: '7' as CompanyId,
        name: 'Ozon',
        city: 'Москва',
        website: 'https://www.ozon.ru',
        logoUrl: '/images/companies/ozon.svg',
    },
    {
        id: '8' as CompanyId,
        name: 'Сбер',
        city: 'Москва',
        website: 'https://www.sberbank.ru',
        logoUrl: '/images/companies/sber.svg',
    },
    {
        id: '9' as CompanyId,
        name: 'Kaspersky',
        city: 'Москва',
        website: 'https://www.kaspersky.ru',
        logoUrl: '/images/companies/kaspersky.svg',
    },
    {
        id: '10' as CompanyId,
        name: 'Selectel',
        city: 'Санкт-Петербург',
        website: 'https://selectel.ru',
        logoUrl: '/images/companies/selectel.svg',
    },
];
