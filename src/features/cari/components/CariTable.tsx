import type { Cari } from "../../../types/cari.types";
import type { Grup } from "../../../types/grup.types";

import {
  CariTipiLabels,
  DurumLabels,
} from "../../../types/cari.types";

interface CariTableProps {
  cariler: Cari[];
  gruplar: Grup[];
  onEdit: (id: string | number) => void;
  onDelete: (id: string | number) => void;
}



const CariTable = ({ cariler, gruplar, onEdit, onDelete }: CariTableProps) => {
  const getGrupAdi = (grupId: number) => {
    const grup = gruplar.find(
      (item) => Number(item.id) === grupId
    );
  
    return grup?.adi ?? "Grup bulunamadı";
  };
  return (
    <table className="cari-table" border={1} cellPadding={8}>
      <thead>
        <tr>
          <th>Ünvan</th>
          <th>Vergi No</th>
          <th>Cari Tipi</th>
          <th>Durum</th>
          <th>Cari Grubu</th>
          <th>Şehir</th>
          <th>İşlemler</th>
        </tr>
      </thead>

      <tbody>
        {cariler.map((cari) => (
          <tr key={cari.id}>
            <td>{cari.unvan}</td>
            <td>{cari.vergiNo}</td>
            <td>{CariTipiLabels[cari.cariTipi]}</td>
            <td>{DurumLabels[cari.durum]}</td>
            <td>{getGrupAdi(cari.grupId)}</td>
            <td>{cari.sehir}</td>
            <td>
              <button onClick={() => onEdit(cari.id)}>
                Düzenle
              </button>

              <button
                type="button"
                onClick={() => onDelete(cari.id)}>
                 Sil
                </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CariTable;