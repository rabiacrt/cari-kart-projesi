import { useEffect, useState } from "react";
import { ErrorMessage, Form, Formik } from "formik";
import * as Yup from "yup";
import { useNavigate, useParams } from "react-router-dom";

import {
  createCari,
  getCariById,
  updateCari,
} from "../../../api/cari.api";

import {
  CariTipi,
  CariTipiOptions,
  Durum,
  DurumOptions,
} from "../../../types/cari.types";

import type { Cari } from "../../../types/cari.types";

const initialValues: Cari = {
  id: 0,
  unvan: "",
  vergiNo: "",
  cariTipi: CariTipi.Musteri,
  durum: Durum.Aktif,
  sehir: "",
  grupId: 0,
};

const validationSchema = Yup.object({
  unvan: Yup.string()
    .trim()
    .required("Ünvan alanı zorunludur.")
    .min(2, "Ünvan en az 2 karakter olmalıdır.")
    .max(100, "Ünvan en fazla 100 karakter olabilir."),

  vergiNo: Yup.string()
    .trim()
    .required("Vergi numarası zorunludur.")
    .matches(/^\d+$/, "Vergi numarası yalnızca rakamlardan oluşmalıdır.")
    .min(10, "Vergi numarası en az 10 haneli olmalıdır.")
    .max(11, "Vergi numarası en fazla 11 haneli olabilir."),

  cariTipi: Yup.string()
    .oneOf(Object.values(CariTipi), "Geçerli bir cari tipi seçiniz.")
    .required("Cari tipi zorunludur."),

  durum: Yup.string()
    .oneOf(Object.values(Durum), "Geçerli bir durum seçiniz.")
    .required("Durum alanı zorunludur."),

  sehir: Yup.string()
    .trim()
    .required("Şehir alanı zorunludur.")
    .min(2, "Şehir en az 2 karakter olmalıdır.")
    .max(50, "Şehir en fazla 50 karakter olabilir."),

    grupId: Yup.number()
    .typeError("Grup numarası bir sayı olmalıdır.")
    .integer("Grup numarası tam sayı olmalıdır.")
    .moreThan(0, "Bir cari grubu seçilmelidir.")
    .required("Cari grubu zorunludur."),  
});

const CariCard = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cari, setCari] = useState<Cari>(initialValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isNew = !id || id === "new";

  useEffect(() => {
    if (isNew) {
      setCari(initialValues);
      setLoading(false);
      return;
    }
  
    const fetchCari = async () => {
      try {
        setLoading(true);
        setError("");
  
        const data = await getCariById(id);
        setCari(data);
      } catch (err) {
        console.error(err);
        setError("Cari bilgileri yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    };

    fetchCari();
  }, [id, isNew]);

  const handleSubmit = async (values: Cari) => {
    try {
      setError("");
  
      if (isNew) {
        await createCari({
          ...values,
          id: Date.now().toString(),
        });
      } else {
        if (!id) {
          setError("Cari numarası bulunamadı.");
          return;
        }
  
        await updateCari(id, values);
      }
  
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Cari kaydedilirken bir hata oluştu.");
    }
  };
  if (loading) {
    return <h2>Yükleniyor...</h2>;
  }

  return (
    <div>
      <h1>{isNew ? "Yeni Cari" : "Cari Düzenle"}</h1>

      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}

      <Formik
        initialValues={cari}
        validationSchema={validationSchema}
        enableReinitialize
        onSubmit={handleSubmit}
      >
        {({
          values,
          handleChange,
          handleBlur,
          setFieldValue,
          isSubmitting,
        }) => (
          <Form noValidate>
            <div className="form-field">
              <label htmlFor="unvan">Ünvan</label>

              <input
                id="unvan"
                name="unvan"
                type="text"
                value={values.unvan}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              <ErrorMessage
                name="unvan"
                component="div"
                className="field-error"
              />
            </div>

            <div>
              <label htmlFor="vergiNo">Vergi No</label>

              <input
                id="vergiNo"
                name="vergiNo"
                type="text"
                inputMode="numeric"
                value={values.vergiNo}
                onChange={handleChange}
                onBlur={handleBlur}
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
              />

              <ErrorMessage
                name="sehir"
                component="div"
                className="field-error"
              />
            </div>

            <div className="form-field">
              <label htmlFor="grupId">Cari Grup Numarası</label>

              <input
                id="grupId"
                name="grupId"
                type="number"
                min={1}
                value={values.grupId}
                onBlur={handleBlur}
                onChange={(event) => {
                  setFieldValue(
                    "grupId",
                    Number(event.target.value)
                  );
                }}
              />

              <ErrorMessage
                name="grupId"
                component="div"
                className="field-error"
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Kaydediliyor..." : "Kaydet"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/")}
                disabled={isSubmitting}
              >
                İptal
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CariCard;