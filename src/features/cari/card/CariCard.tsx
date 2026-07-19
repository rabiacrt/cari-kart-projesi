import { useEffect, useState } from "react";
import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";

import Notification from "../../../components/Notification";

import type {
  NotificationType,
} from "../../../components/Notification";

import {
  createCari,
  deleteCari,
  getCariById,
  updateCari,
} from "../../../api/cari.api";

import { getGrupById } from "../../../api/grup.api";

import {
  CariTipi,
  Durum,
} from "../../../utils/project/cari";

import type {
  CariFormValues,
} from "../../../utils/project/cari";

import GenelBilgiler from "./GenelBilgiler";
import CariGroupModal from "../modal/CariGroupModal";

import "./CariCard.scss";

const emptyFormValues: CariFormValues = {
  id: "",
  unvan: "",
  vergiNo: "",
  cariTipi: CariTipi.Musteri,
  durum: Durum.Aktif,
  sehir: "",
  grupId: 0,
  grupAdi: "",
};

const validationSchema = Yup.object({
  unvan: Yup.string()
    .trim()
    .required("Ünvan zorunludur."),

  vergiNo: Yup.string()
    .matches(
      /^\d{10}$/,
      "Vergi numarası 10 haneli olmalıdır."
    )
    .required("Vergi numarası zorunludur."),

  cariTipi: Yup.string()
    .required("Cari tipi zorunludur."),

  durum: Yup.string()
    .required("Durum zorunludur."),

  sehir: Yup.string()
    .trim()
    .required("Şehir zorunludur."),

  grupId: Yup.number()
    .moreThan(0, "Cari grubu seçiniz.")
    .required("Cari grubu zorunludur."),
});

interface CariCardNotification {
  message: string;
  type: NotificationType;
  linkText?: string;
}

const CariCard = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [initialValues, setInitialValues] =
    useState<CariFormValues>(emptyFormValues);

  const [isGroupModalOpen, setIsGroupModalOpen] =
    useState(false);

  const [loading, setLoading] = useState(isEditMode);
  const [error, setError] = useState("");

  /*
   * Hook, koşullu return'den önce tanımlanmalıdır.
   * Böylece her render sırasında Hook sırası aynı kalır.
   */
  const [notification, setNotification] =
    useState<CariCardNotification | null>(null);

  useEffect(() => {
    if (!id) {
      setInitialValues(emptyFormValues);
      setLoading(false);
      setNotification(null);
      return;
    }

    const fetchCari = async () => {
      try {
        setLoading(true);
        setError("");
        setNotification(null);

        const cariData = await getCariById(id);

        let grupAdi = "";

        if (cariData.grupId) {
          try {
            const grupData = await getGrupById(
              String(cariData.grupId)
            );

            grupAdi = grupData.adi;
          } catch (groupError) {
            console.error(
              "Cari grubu yüklenemedi:",
              groupError
            );

            setNotification({
              type: "warning",
              message:
                "Bu cariye bağlı grup bulunamadı.",
              linkText:
                "Grup seçmek için tıklayınız",
            });
          }
        }

        setInitialValues({
          ...cariData,
          grupAdi,
        });
      } catch (err) {
        console.error(err);
        setError(
          "Cari bilgileri yüklenirken bir hata oluştu."
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchCari();
  }, [id]);

  const handleSubmit = async (
    values: CariFormValues
  ) => {
    try {
      setError("");

      // grupAdi yalnızca form ekranında kullanılır.
      // API'ye gönderilecek cari verisinden çıkarılır.
      const {
        grupAdi: _grupAdi,
        ...cariPayload
      } = values;

      if (isEditMode && id) {
        await updateCari(id, cariPayload);

        navigate("/", {
          state: {
            notification: {
              type: "success",
              message:
                "Cari başarıyla güncellendi.",
            },
          },
        });

        return;
      }

      await createCari(cariPayload);

      navigate("/", {
        state: {
          notification: {
            type: "success",
            message:
              "Cari başarıyla oluşturuldu.",
          },
        },
      });
    } catch (err) {
      console.error(err);
      setError(
        "Cari kaydedilirken bir hata oluştu."
      );
    }
  };

  const handleDelete = async () => {
    if (!id) {
      return;
    }

    const shouldDelete = window.confirm(
      "Bu cari kaydını silmek istediğinize emin misiniz?"
    );

    if (!shouldDelete) {
      return;
    }

    try {
      setError("");

      await deleteCari(id);

      navigate("/", {
        state: {
          notification: {
            type: "success",
            message: "Kayıt silindi.",
          },
        },
      });
    } catch (err) {
      console.error(err);
      setError(
        "Kayıt silinirken bir hata oluştu."
      );
    }
  };

  const handleNotificationLinkClick = () => {
    setNotification(null);
    setIsGroupModalOpen(true);
  };

  /*
   * Erken return bütün Hook'lardan sonra bulunmalıdır.
   */
  if (loading) {
    return <h2>Yükleniyor...</h2>;
  }

  return (
    <div className="cari-card">
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          linkText={notification.linkText}
          onLinkClick={
            notification.linkText
              ? handleNotificationLinkClick
              : undefined
          }
          onClose={() =>
            setNotification(null)
          }
          duration={0}
        />
      )}

      <h1>
        {isEditMode
          ? "Cari Düzenle"
          : "Yeni Cari"}
      </h1>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <Formik<CariFormValues>
        initialValues={initialValues}
        validationSchema={validationSchema}
        enableReinitialize
        onSubmit={handleSubmit}
      >
        {({
          values,
          handleChange,
          handleBlur,
          setValues,
          isSubmitting,
        }) => (
          <>
            <Form>
              <GenelBilgiler
                values={values}
                handleChange={handleChange}
                handleBlur={handleBlur}
                onOpenGroupModal={() =>
                  setIsGroupModalOpen(true)
                }
                onCancel={() => navigate("/")}
                onDelete={handleDelete}
                isEditMode={isEditMode}
                isSubmitting={isSubmitting}
                isInModal={false}
              />
            </Form>

            <CariGroupModal
              open={isGroupModalOpen}
              selectedGroupId={values.grupId}
              onClose={() =>
                setIsGroupModalOpen(false)
              }
              onSelect={(grup) => {
                /*
                 * Teslim kriteri:
                 * grupId ve grupAdi tek setValues
                 * çağrısıyla güncellenir.
                 */
                setValues({
                  ...values,
                  grupId: Number(grup.id),
                  grupAdi: grup.adi,
                });

                setNotification(null);
                setIsGroupModalOpen(false);
              }}
            />
          </>
        )}
      </Formik>
    </div>
  );
};

export default CariCard;
