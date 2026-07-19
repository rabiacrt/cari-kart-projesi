import { useEffect, useState } from "react";

import { getGruplar } from "../../../api/grup.api";

import type { Grup } from "../../../types/grup.types";

import "./CariGroupModal.scss";

interface CariGroupModalProps {
  open: boolean;
  selectedGroupId?: number;
  onClose: () => void;
  onSelect: (grup: Grup) => void;
}

const CariGroupModal = ({
  open,
  selectedGroupId,
  onClose,
  onSelect,
}: CariGroupModalProps) => {
  const [gruplar, setGruplar] = useState<Grup[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    const fetchGruplar = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getGruplar();
        setGruplar(data);
      } catch (err) {
        console.error(err);
        setError("Cari grupları yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchGruplar();
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cari-group-modal-title"
    >
      <div className="modal-container">
        <div className="modal-header">
          <h2 id="cari-group-modal-title">
            Cari Grup Seçimi
          </h2>

          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
            aria-label="Modalı kapat"
          >
            ×
          </button>
        </div>

        {loading && <p>Gruplar yükleniyor...</p>}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && (
          <table className="group-table">
            <thead>
              <tr>
                <th>Grup Adı</th>
                <th>İşlem</th>
              </tr>
            </thead>

            <tbody>
              {gruplar.map((grup) => {
                const isSelected =
                  Number(grup.id) === selectedGroupId;

                return (
                  <tr
                    key={grup.id}
                    className={
                      isSelected ? "selected-row" : ""
                    }
                  >
                    <td>{grup.adi}</td>

                    <td>
                      
                      <button className="btn btn-secondary"
                        type="button"
                        onClick={() => onSelect(grup)}
                      >
                        {isSelected ? "Seçili" : "Seç"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        <div className="modal-footer">
          <button className="btn btn-secondary"
            type="button"
            onClick={onClose}
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};

export default CariGroupModal;