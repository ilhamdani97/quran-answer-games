import axios from 'axios';
import { Surah } from '@/types';

const API_BASE_URL = 'https://quran-api.santrikoding.com/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getSurahList = async (): Promise<Surah[]> => {
  const response = await api.get('/surah');
  // API returns array directly for /surahList but let's be safe based on curl output
  // curls output was [ { ... }, { ... } ]
  return response.data;
};

export const getSurahDetail = async (nomor: number): Promise<Surah> => {
  const response = await api.get(`/surah/${nomor}`);
  return response.data;
};
