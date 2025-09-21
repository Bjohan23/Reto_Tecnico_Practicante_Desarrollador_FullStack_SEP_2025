import { useState, useEffect, useCallback } from 'react';
import { Bus, BusListParams } from '../types';
import { BusService } from '../services/busService';

export const useBuses = () => {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 0,
    size: parseInt(process.env.REACT_APP_DEFAULT_PAGE_SIZE || '10'),
    totalPages: 0,
    totalElements: 0,
  });

  const fetchBuses = useCallback(async (params: BusListParams = {}) => {
    try {
      setLoading(true);
      setError(null);

      const response = await BusService.getBuses(params);

      setBuses(response.content);
      setPagination({
        page: response.number,
        size: response.size,
        totalPages: response.totalPages,
        totalElements: response.totalElements,
      });
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Error al cargar los buses');
    } finally {
      setLoading(false);
    }
  }, []);

  const getBusById = useCallback(async (id: number): Promise<Bus> => {
    try {
      return await BusService.getBusById(id);
    } catch (err: any) {
      throw new Error(err.response?.data?.message || err.message || 'Error al obtener el bus');
    }
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    fetchBuses({
      page: newPage,
      size: pagination.size,
    });
  }, [fetchBuses, pagination.size]);

  const handlePageSizeChange = useCallback((newSize: number) => {
    fetchBuses({
      page: 0,
      size: newSize,
    });
  }, [fetchBuses]);

  useEffect(() => {
    fetchBuses();
  }, [fetchBuses]);

  return {
    buses,
    loading,
    error,
    pagination,
    fetchBuses,
    getBusById,
    handlePageChange,
    handlePageSizeChange,
  };
};