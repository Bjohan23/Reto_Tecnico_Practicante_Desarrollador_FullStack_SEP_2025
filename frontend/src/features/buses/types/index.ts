export interface Bus {
  id: number;
  busNumber: number;
  plate: string;
  createdAt: string;
  characteristics: string;
  brandName: string;
  active: boolean;
}

export interface BusListParams {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
}

export interface BusContextType {
  buses: Bus[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    size: number;
    totalPages: number;
    totalElements: number;
  };
  fetchBuses: (params?: BusListParams) => Promise<void>;
  getBusById: (id: number) => Promise<Bus>;
}