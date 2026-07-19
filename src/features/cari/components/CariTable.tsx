import type { Cari } from "../../../types/cari.types";
import type { Grup } from "../../../types/grup.types";
import {
  FaPen,
  FaTrash
} from "react-icons/fa";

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
    <div className="table-wrapper">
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
            <td>
  <span className="type-badge">
    {CariTipiLabels[cari.cariTipi]}
  </span>
</td>
<td>
  <span className="status-badge">
    {DurumLabels[cari.durum]}
  </span>
</td>
            <td>{getGrupAdi(cari.grupId)}</td>
            <td>{cari.sehir}</td>
            <td>
  <div className="table-actions">
    <button
      type="button"
      className="btn btn-edit"
      onClick={() => onEdit(cari.id)}
    >
      <FaPen />
      Düzenle
    </button>

    <button
      type="button"
      className="btn btn-delete"
      onClick={() => onDelete(cari.id)}
    >
      <FaTrash />
      Sil
    </button>
  </div>
</td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
};

export default CariTable;