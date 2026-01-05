export const formatRuntime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours} ч ${mins} мин`;
};

export const formatCurrency = (amountString: string): string => {
  const number = parseInt(amountString.replace(/\s/g, ''), 10);

  return new Intl.NumberFormat('ru-RU').format(number);
};