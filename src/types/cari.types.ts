 export const CariTipi ={
    Musteri : "Musteri",
    Tedarikci : "Tedarikci",
    HerIkisi : "HerIkisi",
  } as const;
  export type CariTipi =
  (typeof CariTipi)[keyof typeof CariTipi];

  export const Durum = {
    Aktif : "Aktif",
    Pasif : "Pasif",
  } as const;
  export type Durum =
  (typeof Durum)[keyof typeof Durum];

  export interface Cari {
    id: string | number;
    unvan: string;
    vergiNo: string;
    cariTipi: CariTipi;
    durum: Durum;
    grupId: number;
    sehir: string;
  }

  export interface CariFormValues extends Cari {
    grupAdi: string;
  }

  export const CariTipiLabels: Record<CariTipi, string> = {
    [CariTipi.Musteri]: "Müşteri",
    [CariTipi.Tedarikci]: "Tedarikçi",
    [CariTipi.HerIkisi]: "Her İkisi",
  };

  export const DurumLabels: Record<Durum, string> = {
    [Durum.Aktif]: "Aktif",
    [Durum.Pasif]: "Pasif",
  };

  export const CariTipiOptions = Object.entries(CariTipiLabels).map(
    ([value, label]) => ({
      value,
      label,
    })
  );
  
  export const DurumOptions = Object.entries(DurumLabels).map(
    ([value, label]) => ({
      value,
      label,
    })
  );