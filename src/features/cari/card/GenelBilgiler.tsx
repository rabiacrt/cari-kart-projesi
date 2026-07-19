import { ErrorMessage } from "formik";

import {
    CariTipiOptions,
    DurumOptions,
  } from "../../../utils/project/cari";
  
  import type {
    CariFormValues,
  } from "../../../utils/project/cari";

import type { ChangeEventHandler, FocusEventHandler } from "react";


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
          ? "genel-bilgiler genel-bilgiler--modal"
          : "genel-bilgiler genel-bilgiler--card"
      }
    >
      {!isInModal && <h2>Genel Bilgiler</h2>}

      <div className="form-field">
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

      <div className="form-field">
        <label htmlFor="vergiNo">Vergi Numarası</label>

        <input
          id="vergiNo"
          name="vergiNo"
          type="text"
          value={values.vergiNo}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Vergi numarasını giriniz"
        />

        <ErrorMessage
          name="vergiNo"
          component="div"
          className="field-error"
        />
      </div>

      <div className="form-field">
        <label htmlFor="cariTipi">Cari Tipi</label>

        <select
          id="cariTipi"
          name="cariTipi"
          value={values.cariTipi}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          {CariTipiOptions.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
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

      <div className="form-field">
        <label htmlFor="durum">Durum</label>

        <select
          id="durum"
          name="durum"
          value={values.durum}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          {DurumOptions.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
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

      <div className="form-field">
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

      <div className="form-field">
        <label htmlFor="grupAdi">Cari Grubu</label>

        <div className="group-selector">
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
            onClick={onOpenGroupModal}
          >
            Grup Seç
          </button>
        </div>

        <ErrorMessage
          name="grupId"
          component="div"
          className="field-error"
        />
      </div>

      <div className="form-actions">

      <div className="form-actions__left">

      {isEditMode && onDelete && !isInModal && (
  <button
    type="button"
    className="delete-button"
    onClick={onDelete}
    disabled={isSubmitting}
  >
    Sil
  </button>
)}

      </div>

      <div className="form-actions__right">

      <button
  type="button"
  onClick={onCancel}
  disabled={isSubmitting}
>
  {isInModal ? "Kapat" : "İptal"}
</button>

        <button type="submit">
         Kaydet
        </button>

       </div>

      </div>
    </div>
  );
};

export default GenelBilgiler;