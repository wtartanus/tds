import { useState, useEffect } from "react";

import Select from "./components/select/Select";

type Currency = {
  short_code: string
}

function App() {
  const [currencies, setCurrencies] = useState<Currency[]>();
  const [convertedAmount, setConvertedAmount] = useState('0');
  const [amountToConvert, setAmountToConvert] = useState('0');
  const [fromCurrency, setFromCurrency] = useState('PLN');
  const [toCurrency, setToCurrency] = useState('USD');

  useEffect(() => {
    fetch("https://api.currencybeacon.com/v1/currencies?api_key=QngUfdx5xiYeHi3vc971IGPbZneFr7aD")
      .then((res) => res.json())
      .then((data) => {
        setCurrencies(data.response);
      });
  }, []);

  useEffect(() => {
    fetch(`https://api.currencybeacon.com/v1/convert?from=${fromCurrency}&to=${toCurrency}&amount=${amountToConvert}&api_key=QngUfdx5xiYeHi3vc971IGPbZneFr7aD`)
      .then((res) => res.json())
      .then((data) => {
        setConvertedAmount(data.response.value);
      });
  }, [fromCurrency, toCurrency, amountToConvert]);

  if (!currencies?.length) {
    return <div>Loading</div>
  }

  function handleFromCurrencyChange(value: string) {
    setFromCurrency(value);
  }

  function handleToCurrencyChange(value: string) {
    setToCurrency(value);
  }

  function handleAmountToConvertChange(e: React.ChangeEvent<HTMLInputElement>) {
    setAmountToConvert(e.target.value);
  }

  return (
    <div className='h-screen flex justify-center items-center'>
      <div className="h-1/3 w-1/3 p-5 bg-blue-100 rounded-lg shadow-lg flex flex-col justify-center items-center">
        <div className="flex justify-between pb-5 w-full items-center">
          <input 
            className="border p-2 rounded mr-3 bg-white w-3/4" 
            type="text" 
            value={amountToConvert}
            onChange={handleAmountToConvertChange}
          />
          <Select
            options={currencies?.map(value => ({ isSelected: value.short_code === fromCurrency, value: value.short_code}))}
            onChange={handleFromCurrencyChange} 
            htmlClass="w-1/4"
          />
        </div>
        <div className="flex justify-between w-full items-center">
          <p className="mr-3 w-3/4">{convertedAmount}</p>
          <Select
            options={currencies?.map(value => ({ isSelected: value.short_code === toCurrency, value: value.short_code}))}
            onChange={handleToCurrencyChange} 
            htmlClass="w-1/4"
          />
        </div>
      </div>
    </div>
  )
}

export default App
