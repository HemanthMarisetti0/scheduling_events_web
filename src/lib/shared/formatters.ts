export const formatToISO = (dateTimeLocal: string): string => {
  return new Date(dateTimeLocal).toISOString();
};