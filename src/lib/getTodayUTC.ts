import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

export const getTodayUTC = (): string => {
  return dayjs().utc().format('YYYY-MM-DD');
};
