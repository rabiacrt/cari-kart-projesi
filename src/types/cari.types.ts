 export enum CariTipi {
    Musteri = "Musteri",
    Tedarikci = "Tedarikci",
    HerIkisi = "HerIkisi",
  }

  export enum Durum {
    Aktif = "Aktif",
    Pasif = "Pasif",
  } 

  export interface Cari {
    id: string | number;
    unvan: string;
    vergiNo: string;
    cariTipi: CariTipi;
    durum: Durum;
    grupId: number;
    sehir: string;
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