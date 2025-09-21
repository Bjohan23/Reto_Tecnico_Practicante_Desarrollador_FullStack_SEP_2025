import { apiService } from '../../../shared/services/api';
import { PaginatedResponse } from '../../../shared/types/api';
import { Bus, BusListParams } from '../types';

export class BusService {
  static async getBuses(params: BusListParams = {}): Promise<PaginatedResponse<Bus>> {
    const queryParams = {
      page: params.page ?? 0,
      size: params.size ?? 10,
      sortBy: params.sortBy ?? 'id',
      sortDir: params.sortDir ?? 'asc',
    };

    return apiService.get<PaginatedResponse<Bus>>('/bus', queryParams);
  }

  static async getBusById(id: number): Promise<Bus> {
    return apiService.get<Bus>(`/bus/${id}`);
  }
}