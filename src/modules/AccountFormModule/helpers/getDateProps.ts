import dayjs from 'dayjs';

export const getDateProps = (date?: string) => ({ value: date ? dayjs(date) : null });
