import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  deleteCari,
  getCariler,
} from "../../../api/cari.api";

import {
  CariTipiOptions,
  DurumOptions,
} from "../../../types/cari.types";

import type { Cari } from "../../../types/cari.types";

import CariTable from "../components/CariTable";

const CariList = () => {
  const [cariler, setCariler] = useState<Cari[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCariTipi, setSelectedCariTipi] = useState("");
  const [selectedDurum, setSelectedDurum] = useState("");

  const navigate = useNavigate();

  const filteredCariler = cariler.filter((cari) => {
    const matchSearch = cari.unvan
      .toLocaleLowerCase("tr-TR")
      .includes(searchTerm.toLocaleLowerCase("tr-TR"));

    const matchCariTipi =
      selectedCariTipi === "" ||
      cari.cariTipi === selectedCariTipi;

    const matchDurum =
      selectedDurum === "" ||
      cari.durum === selectedDurum;

    return matchSearch && matchCariTipi && matchDurum;
  });

  useEffect(() => {
    const fetchCariler = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getCariler();
        setCariler(data);
      } catch (err) {
        console.error(err);
        setError("Cari listesi yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchCariler();
  }, []);

  const handleDelete = async (cari: Cari) => {
    const isConfirmed = window.confirm(
      `"${cari.unvan}" isimli cariyi silmek istediğinize emin misiniz?`
    );

    if (!isConfirmed) {
      return;
    }

    try {
      setError("");

      await deleteCari(cari.id);

      setCariler((currentCariler) =>
        currentCariler.filter(
          (currentCari) => currentCari.id !== cari.id
        )
      );
    } catch (err) {
      console.error(err);
      setError("Cari silinirken bir hata oluştu.");
    }
  };

  if (loading) {
    return <h2>Yükleniyor...</h2>;
  }

  return (
    <div>
      <h1>Cari Listesi</h1>

      {error && <p role="alert">{error}</p>}

      <button
        type="button"
        onClick={() => navigate("/cari/new")}
      >
        + Yeni Cari
      </button>

      <div style={{ marginTop: "16px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Ünvan ara..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={selectedCariTipi}
          onChange={(event) =>
            setSelectedCariTipi(event.target.value)
          }
        >
          <option value="">Tüm Tipler</option>

          {CariTipiOptions.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={selectedDurum}
          onChange={(event) =>
            setSelectedDurum(event.target.value)
          }
        >
          <option value="">Tüm Durumlar</option>

          {DurumOptions.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <CariTable
        cariler={filteredCariler}
        onEdit={(id) => navigate(`/cari/${id}`)}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default CariList;