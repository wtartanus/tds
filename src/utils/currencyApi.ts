import { type Currency } from "../types";

const API_KEY = "QngUfdx5xiYeHi3vc971IGPbZneFr7aD";
const BASE_URL = "https://api.currencybeacon.com/v1";

async function request<T>(url: string): Promise<T> {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  const data = await res.json();

  return data.response;
}

export function getCurrencies() {
  return request<Currency[]>(`${BASE_URL}/currencies?api_key=${API_KEY}`);
}

export function convertCurrency(from: string, to: string, amount: string) {
  return request<{ value: string }>(
    `${BASE_URL}/convert?from=${from}&to=${to}&amount=${amount}&api_key=${API_KEY}`
  );
}
