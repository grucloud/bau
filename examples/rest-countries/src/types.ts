export type Country = {
  name: string;
  nativeName: string;
  flag: string;
  population: number;
  region: string;
  subregion: string;
  capital: string;
  currencies: { name: string }[];
  languages: { name: string }[];
  topLevelDomain: string[];
  borders: string[];
};
