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
  isValidVergiNo,
} from "../../../utils/_project/cari";

import type {
  Cari,
  CariFormValues,
} from "../../../utils/_project/cari";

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
  grupId: "",
  grupAdi: "",
};

const validationSchema = Yup.object({
  unvan: Yup.string()
    .trim()
    .required("Ünvan zorunludur."),

  vergiNo: Yup.string()
    .required("Vergi numarası zorunludur.")
    .test(
      "vergi-no-length",
      "Vergi numarası tam olarak 10 haneli olmalıdır.",
      (value) =>
        typeof value === "string" &&
        isValidVergiNo(value)
    ),

  cariTipi: Yup.string()
    .required("Cari tipi zorunludur."),

  durum: Yup.string()
    .required("Durum zorunludur."),

  sehir: Yup.string()
    .trim()
    .required("Şehir zorunludur."),

  grupId: Yup.string()
    .trim()
    .required("Cari grubu seçiniz."),
});

interface CariCardNotification {
  message: string;
  type: NotificationType;
  linkText?: string;
}

interface CariCardProps {
  isModal?: boolean;
  open?: boolean;
  onClose?: () => void;
  onSaved?: (cari: Cari) => void;
}

const CariCard = ({
  isModal = false,
  open = true,
  onClose,
  onSaved,
}: CariCardProps) => {
  const { id: routeId } = useParams();
  const navigate = useNavigate();

  const id = isModal ? undefined : routeId;
  const isEditMode = Boolean(id);

  const [initialValues, setInitialValues] =
    useState<CariFormValues>(emptyFormValues);

  const [isGroupModalOpen, setIsGroupModalOpen] =
    useState(false);

  const [loading, setLoading] = useState(isEditMode);

  const [notification, setNotification] =
    useState<CariCardNotification | null>(null);

  useEffect(() => {

    if (isModal) {

      return;
    }

    if (!id) {
      return;
    }

    const fetchCari = async () => {
      try {
        setLoading(true);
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
      } catch (error) {
        console.error(error);

        setNotification({
          type: "error",
          message:
            "Cari bilgileri yüklenirken bir hata oluştu.",
        });
      } finally {
        setLoading(false);
      }
    };

    void fetchCari();
  }, [id, isModal]);

  const closeCard = () => {
    setIsGroupModalOpen(false);
    setNotification(null);

    if (isModal) {
      onClose?.();
      return;
    }

    navigate("/");
  };

  const handleSubmit = async (
    values: CariFormValues
  ) => {
    try {
      const cariPayload = {
        id: values.id,
        unvan: values.unvan,
        vergiNo: values.vergiNo,
        cariTipi: values.cariTipi,
        durum: values.durum,
        sehir: values.sehir,
        grupId: values.grupId,
      };

      if (isEditMode && id) {
        const updatedCari = await updateCari(
          id,
          cariPayload
        );

        navigate("/", {
          state: {
            notification: {
              type: "success",
              message:
                "Cari başarıyla güncellendi.",
            },
          },
        });

        onSaved?.(updatedCari);

        return;
      }

      const createdCari = await createCari(
        cariPayload
      );

      if (isModal) {
        onSaved?.(createdCari);
        closeCard();
        return;
      }

      navigate("/", {
        state: {
          notification: {
            type: "success",
            message:
              "Cari başarıyla oluşturuldu.",
          },
        },
      });
    } catch (error) {
      console.error(error);

      setNotification({
        type: "error",
        message:
          "Cari kaydedilirken bir hata oluştu.",
      });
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
      await deleteCari(id);

      navigate("/", {
        state: {
          notification: {
            type: "success",
            message: "Kayıt silindi.",
          },
        },
      });
    } catch (error) {
      console.error(error);

      setNotification({
        type: "error",
        message:
          "Kayıt silinirken bir hata oluştu.",
      });
    }
  };

  const handleNotificationLinkClick = () => {
    setNotification(null);
    setIsGroupModalOpen(true);
  };


  if (isModal && !open) {
    return null;
  }

  if (loading) {
    return <h2>Yükleniyor...</h2>;
  }

  const cardContent = (
    <div className="cari-card-container">
      <div className="card-header">
        <div>
          <h1>
            {isEditMode
              ? "Cari Düzenle"
              : "Yeni Cari"}
          </h1>

          <p>
            {isEditMode
              ? "Cari bilgilerini güncelleyebilir veya kaydı silebilirsiniz."
              : "Yeni cari kaydı oluşturmak için bilgileri doldurun."}
          </p>
        </div>

        {!isModal && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/")}
          >
            Listeye Dön
          </button>
        )}

        {isModal && (
          <button
            type="button"
            className="modal-close-button"
            onClick={closeCard}
            aria-label="Modalı kapat"
          >
            ×
          </button>
        )}
      </div>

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

      <Formik<CariFormValues>
        initialValues={initialValues}
        validationSchema={validationSchema}
        enableReinitialize
        validateOnChange
        validateOnBlur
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
                onCancel={closeCard}
                onDelete={handleDelete}
                isEditMode={isEditMode}
                isSubmitting={isSubmitting}
                isInModal={isModal}
              />
            </Form>

            <CariGroupModal
              open={isGroupModalOpen}
              selectedGroupId={values.grupId}
              onClose={() =>
                setIsGroupModalOpen(false)
              }
              onSelect={(grup) => {
                setValues({
                  ...values,
                  grupId: grup.id,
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

  if (isModal) {
    return (
      <div
        className="cari-card-modal-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cari-form-modal-title"
        onMouseDown={closeCard}
      >
        <div
          className="cari-card-modal-content"
          onMouseDown={(event) =>
            event.stopPropagation()
          }
        >
          {cardContent}
        </div>
      </div>
    );
  }

  return (
    <div className="cari-card-page">
      {cardContent}
    </div>
  );
};

export default CariCard;