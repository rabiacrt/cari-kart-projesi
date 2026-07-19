import axios from "axios";
import type { Cari } from "../types/cari.types";


const api = axios.create({
  baseURL: "http://localhost:3001",
});

export const getCariler = async (): Promise<Cari[]> => {
  const response = await api.get<Cari[]>("/cariler");
  return response.data;
};

export const getCariById = async (
  id: string | number
): Promise<Cari> => {
  const response = await api.get<Cari>(`/cariler/${id}`);
  return response.data;
};
   
export const createCari = async (cari: Cari) => {
    const response = await api.post("/cariler", cari);
    return response.data;
  };

  export const updateCari = async (
    id: string | number,
    cari: Cari
  ): Promise<Cari> => {
    const response = await api.put<Cari>(
      `/cariler/${id}`,
      cari
    );
    return response.data;
  };  

  export const deleteCari = async (
    id: string | number
  ): Promise<void> => {
    await api.delete(`/cariler/${id}`);
  };

