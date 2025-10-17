import { Destination } from '../types/Destinasi';

export type RootStackParamList = {
  Home: undefined; // Layar Home tidak butuh parameter
  DetailDestination: { Destinasi: Destination }; // Layar DetailDestination butuh obyek { Destinasi: ... }
  Detail: undefined; // Layar 'Detail' dari banner (berdasarkan kode Anda)
};
