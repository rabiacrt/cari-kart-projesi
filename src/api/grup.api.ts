import axios from "axios";
import type { Grup } from "../types/grup.types";

const api = axios.create({
  baseURL: "http://localhost:3001",
});

export const getGruplar = async (): Promise<Grup[]> => {
  const response = await api.get<Grup[]>("/gruplar");
  return response.data;
};

export const getGrupById = async (
  id: string | number
): Promise<Grup> => {
  const response = await api.get<Grup>(`/gruplar/${id}`);
  return response.data;
};