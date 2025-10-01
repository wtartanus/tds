import {
  useState,
  useEffect,
} from "react";
import {type Currency, type AppState } from "./types";
import { getCurrencies } from './utils/currencyApi';

import Loader from "./components/loader/Loader";
import CurrencyConverter from "./components/currencyConverter/currencyConverter";
import ErrorMessage from "./components/errorMessage/ErrorMessage";

function App() {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [appState, setAppState] = useState<AppState>('LOADING');

  useEffect(() => {
    const fetchCurrencies = async () => {
      setAppState('LOADING');
      try {
        const currenciesResponse = await getCurrencies();
        setCurrencies(currenciesResponse);
        setAppState('DATA_LOADED');
      } catch (e: unknown) {
        setAppState('ERROR');
      }
    };

    fetchCurrencies();
  }, []);

  return (
    <div className='h-screen flex justify-center items-center'>
      <div className="h-1/3 w-1/3 p-5 bg-blue-100 rounded-lg shadow-lg flex flex-col justify-center items-center">
        {appState === 'LOADING' ? <Loader /> : null}
        {appState === 'ERROR' ? <ErrorMessage /> : null}
        {
          appState === 'DATA_LOADED'
            ? <CurrencyConverter 
                currencies={currencies}
                updateAppState={setAppState}
              /> 
            : null
        }
      </div>
    </div>
  )
}

export default App
