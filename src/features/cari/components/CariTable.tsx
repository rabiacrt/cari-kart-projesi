import type { Cari } from "../../../types/cari.types";

import {
  CariTipiLabels,
  DurumLabels,
} from "../../../types/cari.types";

interface CariTableProps {
  cariler: Cari[];
  onEdit: (id: string | number) => void;
  onDelete: (cari: Cari) => void;
}

const CariTable = ({ cariler, onEdit, onDelete }: CariTableProps) => {
  return (
    <table border={1} cellPadding={8}>
      <thead>
        <tr>
          <th>Ünvan</th>
          <th>Vergi No</th>
          <th>Cari Tipi</th>
          <th>Durum</th>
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
            <td>{cari.sehir}</td>
            <td>
              <button onClick={() => onEdit(cari.id)}>
                Düzenle
              </button>

              <button
                type="button"
                onClick={() => onDelete(cari)}>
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