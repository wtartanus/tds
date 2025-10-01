import { type Currency, type Option } from "../types";

export function mapCurrencyToOption(
  currency: Currency,
  selectedCurrency: string
): Option {
  return ({
    value: currency.short_code,
    isSelected: currency.short_code === selectedCurrency,
  });
}
