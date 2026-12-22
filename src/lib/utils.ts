export const formatPrice = (
  value: number,
  currency: string = "NPR",
): string => {
  const locale = currency === "NPR" ? "en-IN" : undefined;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
};
