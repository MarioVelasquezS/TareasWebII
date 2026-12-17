import axios from 'axios';

const API_URL = 'http://localhost:5000';

export interface PromedioCategoria {
  categoria: string;
  valor_promedio: number;
}

export interface CantidadMarca {
  marca: string;
  cantidad_productos: number;
}

export const fetchPromedioCategoria = async (): Promise<PromedioCategoria[]> => {
  const response = await axios.get<PromedioCategoria[]>(`${API_URL}/promedio-por-categoria`);
  return response.data;
};

export const fetchCantidadMarca = async (): Promise<CantidadMarca[]> => {
  const response = await axios.get<CantidadMarca[]>(`${API_URL}/cantidad-por-marca`);
  return response.data;
};
