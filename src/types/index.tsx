export type Currency = {
  short_code: string
};

export type Option = {
  value: string,
  isSelected: boolean
}

export type AppState = 'LOADING' | 'ERROR' | 'DATA_LOADED';
