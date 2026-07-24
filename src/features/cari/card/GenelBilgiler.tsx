import { ErrorMessage } from "formik";
import type {
  ChangeEventHandler,
  FocusEventHandler,
} from "react";
import {
  FaArrowLeft,
  FaFolderOpen,
  FaSave,
  FaTrash,
} from "react-icons/fa";

import {
  CariTipiOptions,
  DurumOptions,
  formatVergiNo,
} from "../../../utils/_project/cari";

import type {
  CariFormValues,
} from "../../../utils/_project/cari";

interface GenelBilgilerProps {
  values: CariFormValues;

  handleChange: ChangeEventHandler<
    HTMLInputElement | HTMLSelectElement
  >;

  handleBlur: FocusEventHandler<
    HTMLInputElement | HTMLSelectElement
  >;

  onOpenGroupModal: () => void;
  onCancel: () => void;
  onDelete?: () => void;

  isEditMode?: boolean;
  isSubmitting: boolean;
  isInModal?: boolean;
}

const GenelBilgiler = ({
  values,
  handleChange,
  handleBlur,
  onOpenGroupModal,
  onCancel,
  onDelete,
  isEditMode = false,
  isSubmitting,
  isInModal = false,
}: GenelBilgilerProps) => {
  return (
    <div
      className={
        isInModal
          ? "cari-form genel-bilgiler genel-bilgiler--modal"
          : "cari-form genel-bilgiler genel-bilgiler--card"
      }
    >
      {!isInModal && (
        <div className="form-section-heading">
          <div>
            <h2 className="form-section-title">Genel Bilgiler</h2>
            <p className="form-section-description">
              Cari kaydına ait temel bilgileri eksiksiz doldurun.
            </p>
          </div>
        </div>
      )}

      <div className="form-grid">
        <div className="form-group form-group-full">
          <label htmlFor="unvan">Ünvan</label>

          <input
            id="unvan"
            name="unvan"
            type="text"
            value={values.unvan}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Cari ünvanını giriniz"
          />

          <ErrorMessage
            name="unvan"
            component="div"
            className="field-error"
          />
        </div>

        <div className="form-group">
          <label htmlFor="vergiNo">Vergi Numarası</label>

          <input
           id="vergiNo"
           name="vergiNo"
           type="text"
           inputMode="numeric"
           maxLength={10}
           value={values.vergiNo}
           onChange={(event) => {
           event.target.value = formatVergiNo(event.target.value);
           handleChange(event);
           }}
           onBlur={handleBlur}
          placeholder="Vergi numarasını giriniz"
          />

          <ErrorMessage
            name="vergiNo"
            component="div"
            className="field-error"
          />
        </div>

        <div className="form-group">
          <label htmlFor="sehir">Şehir</label>

          <input
            id="sehir"
            name="sehir"
            type="text"
            value={values.sehir}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Şehir giriniz"
          />

          <ErrorMessage
            name="sehir"
            component="div"
            className="field-error"
          />
        </div>

        <div className="form-group">
          <label htmlFor="cariTipi">Cari Tipi</label>

          <select
            id="cariTipi"
            name="cariTipi"
            value={values.cariTipi}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            {CariTipiOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <ErrorMessage
            name="cariTipi"
            component="div"
            className="field-error"
          />
        </div>

        <div className="form-group">
          <label htmlFor="durum">Durum</label>

          <select
            id="durum"
            name="durum"
            value={values.durum}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            {DurumOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <ErrorMessage
            name="durum"
            component="div"
            className="field-error"
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="grupAdi">Cari Grubu</label>

          <div className="field-with-button">
            <input
              id="grupAdi"
              name="grupAdi"
              type="text"
              value={values.grupAdi}
              placeholder="Cari grubu seçiniz"
              readOnly
            />

            <button
              type="button"
              className="btn btn-group"
              onClick={onOpenGroupModal}
              disabled={isSubmitting}
            >
              <FaFolderOpen aria-hidden="true" />
              Grup Seç
            </button>
          </div>

          <ErrorMessage
            name="grupId"
            component="div"
            className="field-error"
          />
        </div>
      </div>

      <div className="form-actions">
        <div className="form-actions-left">
          {isEditMode && onDelete && !isInModal && (
            <button
              type="button"
              className="btn btn-danger"
              onClick={onDelete}
              disabled={isSubmitting}
            >
              <FaTrash aria-hidden="true" />
              Sil
            </button>
          )}
        </div>

        <div className="form-actions-right">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            <FaArrowLeft aria-hidden="true" />
            {isInModal ? "Kapat" : "İptal"}
          </button>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            <FaSave aria-hidden="true" />
            {isSubmitting ? "Kaydediliyor..." : "Kaydet"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GenelBilgiler;