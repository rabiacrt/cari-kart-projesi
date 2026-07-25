import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import "./CariList.scss";
import { getGruplar } from "../../../api/grup.api";
import type { Grup } from "../../../types/grup.types";
import Notification from "../../../components/Notification";
import { FaUsers, FaPlus } from "react-icons/fa";
import CariCard from "../card/CariCard";


import type {
  NotificationType,
} from "../../../components/Notification";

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
  const navigate = useNavigate();
  const location = useLocation();

  const locationState =
    location.state as CariListLocationState | null;
  const [cariler, setCariler] = useState<Cari[]>([]);
  const [gruplar, setGruplar] = useState<Grup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  interface CariListLocationState {
    notification?: {
      message: string;
      type: NotificationType;
    };
  }

  const [notification, setNotification] = useState<{
    message: string;
    type: NotificationType;
  } | null>(
    () => locationState?.notification ?? null
  );

  const [
    isCreateModalOpen,
    setIsCreateModalOpen,
  ] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCariTipi, setSelectedCariTipi] = useState("");
  const [selectedDurum, setSelectedDurum] = useState("");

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
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
  
        const [cariData, grupData] = await Promise.all([
          getCariler(),
          getGruplar(),
        ]);
  
        setCariler(cariData);
        setGruplar(grupData);
      } catch (err) {
        console.error(err);
        setError(
          "Liste bilgileri yüklenirken bir hata oluştu."
        );
      } finally {
        setLoading(false);
      }
    };
  
    void fetchData();
  }, []);

  useEffect(() => {
    if (!locationState?.notification) {
      return;
    }
  
    window.history.replaceState(
      {},
      document.title,
      location.pathname
    );
  }, [
    location.pathname,
    locationState?.notification,
  ]);

  const handleDelete = async (
    id: string | number
  ) => {
    const shouldDelete = window.confirm(
      "Bu cari kaydını silmek istediğinize emin misiniz?"
    );
  
    if (!shouldDelete) {
      return;
    }
  
    try {
      await deleteCari(id);
  
      setCariler((currentCariler) =>
        currentCariler.filter(
          (cari) => String(cari.id) !== String(id)
        )
      );
  
      setNotification({
        type: "success",
        message: "Kayıt silindi.",
      });
    } catch (err) {
      console.error(err);
  
      setNotification({
        message: "Kayıt silinirken bir hata oluştu.",
        type: "error",
      });
    }
  };
  if (loading) {
    return <h2>Yükleniyor...</h2>;
  }

  return (
    <div className="cari-list-page">
    <div className="cari-list-container"> 
    {notification && (
      <Notification
        message={notification.message}
        type={notification.type}
        onClose={() => setNotification(null)}
      />
    )}

<div className="page-header">
  <div className="page-title">
    <div className="page-title-icon"><FaUsers /></div>

    <div>
      <h1>Cari Listesi</h1>
      <p>
        Cari hesaplarınızı görüntüleyin, filtreleyin ve yönetin.
      </p>
    </div>
  </div>

      <button
        type="button"
        className="btn btn-primary"
        onClick={() =>
          setIsCreateModalOpen(true)
        }
      >
       <FaPlus /> Yeni Cari
      </button>
    </div>

    {error && (
    <p className="form-error" role="alert">
      {error}
    </p>
  )}


  
      <div className="list-filters">
        <input
          type="text"
          placeholder="Ünvan ara..."
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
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
  
      {filteredCariler.length === 0 ? (
  <div className="empty-state">
    <h2>Kayıt bulunamadı</h2>

    <p>
      Arama veya filtre kriterlerine uygun cari kaydı
      bulunamadı.
    </p>

    <button
      type="button"
      onClick={() => {
        setSearchTerm("");
        setSelectedCariTipi("");
        setSelectedDurum("");
      }}
    >
      Filtreleri Temizle
    </button>

    {cariler.length === 0 && (
      <button
        type="button"
        onClick={() =>
          setIsCreateModalOpen(true)
        }
      >
        Yeni Cari Oluştur
      </button>
    )}
  </div>
) : (
  <CariTable
    cariler={filteredCariler}
    gruplar={gruplar}
    onEdit={(id) => navigate(`/cari/${id}`)}
    onDelete={handleDelete}
  />
)}
{isCreateModalOpen && (
  <CariCard
    isModal
    open
    onClose={() =>
      setIsCreateModalOpen(false)
    }
    onSaved={(createdCari) => {
      setCariler((currentCariler) => [
        ...currentCariler,
        createdCari,
      ]);

      setNotification({
        type: "success",
        message:
          "Cari başarıyla oluşturuldu.",
      });
    }}
  />
)}
    </div>
    </div>
  );
};

export default CariList;