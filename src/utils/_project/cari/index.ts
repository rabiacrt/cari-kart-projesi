export {
  CariTipi,
  Durum,
  CariTipiLabels,
  DurumLabels,
  CariTipiOptions,
  DurumOptions,
} from "../../../types/cari.types";

export type {
  Cari,
  CariFormValues,
} from "../../../types/cari.types";

export const VERGI_NO_LENGTH = 10;

export const formatVergiNo = (value: string): string => {
  return value.replace(/\D/g, "").slice(0, VERGI_NO_LENGTH);
};

export const isValidVergiNo = (value: string): boolean => {
  return /^\d{10}$/.test(value);
};