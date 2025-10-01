import {
  useState,
  useEffect,
  useMemo
} from 'react';
import { debounce } from "lodash";
import { convertCurrency } from '../../utils/currencyApi';
import { mapCurrencyToOption } from '../../utils/mapCurrencyToOption';
import { type Currency, type AppState } from '../../types';

import Select from "../select/Select";

type Props = {
  currencies: Currency[];
  updateAppState: React.Dispatch<React.SetStateAction<AppState>>
}

export default function CurrencyConverter({
  currencies,
  updateAppState
}: Props) {
  const [fromCurrency, setFromCurrency] = useState('PLN');
  const [toCurrency, setToCurrency] = useState('USD');
  const [convertedAmount, setConvertedAmount] = useState('0');
  const [amountToConvert, setAmountToConvert] = useState('0');

  const debouncedConvert = useMemo(
    () =>
      debounce((from: string, to: string, amount: string) => {
        updateAppState('LOADING');
        convertCurrency(from, to, amount)
          .then(({ value }) => {
            setConvertedAmount(value);
            updateAppState('DATA_LOADED');
          }).catch((e: unknown) => {
            updateAppState('ERROR');
          });
      }, 250),
    []
  );

  useEffect(() => {
    debouncedConvert(fromCurrency, toCurrency, amountToConvert);
  }, [fromCurrency, toCurrency, amountToConvert]);

  function handleAmountToConvertChange(e: React.ChangeEvent<HTMLInputElement>) {
    setAmountToConvert(e.target.value);
  }

  return (
    <>
      <div className="flex justify-between pb-5 w-full items-center">
        <input
          className="border p-2 rounded mr-3 bg-white w-3/4"
          type="text"
          value={amountToConvert}
          onChange={handleAmountToConvertChange}
        />
        <Select
          options={currencies?.map(value => mapCurrencyToOption(value, fromCurrency))}
          onChange={(value) => setFromCurrency(value)}
          htmlClass="w-1/4"
        />
      </div>
      <div className="flex justify-between w-full items-center">
        <p className="mr-3 w-3/4">{convertedAmount}</p>
        <Select
          options={currencies?.map(value => mapCurrencyToOption(value, toCurrency))}
          onChange={(value) => setToCurrency(value)}
          htmlClass="w-1/4"
        />
      </div>
    </>
  )
}
