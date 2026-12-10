export const isValidDate = (value: unknown): value is string => {
    if (typeof value !== 'string' || value.trim() === '') {
        return false;
    }

    const date = new Date(value);

    return !Number.isNaN(date.getTime());
};