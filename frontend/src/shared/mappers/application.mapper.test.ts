import {toApplication} from './application.mapper';
import {describe, it, expect} from 'vitest';
import {ApplicationDto} from '../../../../shared';

describe('toApplication', () => {
    it('should correctly map an applications with sent status', () => {
        const dto: ApplicationDto = {
            id: '1',
            vacancy_id: '1',
            created_at: '2026-12-14T10:00:00.000Z',
            status: {
                status: 'sent',
                sent_at: '2026-12-14T11:00:00.000Z',
            },
        };

        const result = toApplication(dto);

        expect(result.id).toBe('1');
        expect(result.vacancyId).toBe('1');
        expect(result.createdAt).toEqual(new Date('2026-12-14T10:00:00.000Z'));
        expect(result.status).toEqual({
            status: 'sent',
            sentAt: new Date('2026-12-14T11:00:00.000Z'),
        });
    });

    it('should correctly map an applications with offer status', () => {
        const dto: ApplicationDto = {
            id: '2',
            vacancy_id: '2',
            created_at: '2026-12-14T10:00:00.000Z',
            status: {
                status: 'offer',
                salary: 150000,
            },
        };

        const result = toApplication(dto);

        expect(result.id).toBe('2');
        expect(result.vacancyId).toBe('2');
        expect(result.createdAt).toEqual(new Date('2026-12-14T10:00:00.000Z'));
        expect(result.status).toEqual({
            status: 'offer',
            salary: 150000,
        });
    });
});
