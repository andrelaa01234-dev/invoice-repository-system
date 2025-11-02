/* eslint-disable @typescript-eslint/no-explicit-any */
// src/api/crudService.ts
import axiosClient from "./axiosClient";

export const crudService = {
  getAll: async <T>(endpoint: string): Promise<T[]> => {
    const res = await axiosClient.get(endpoint);
    return res.data.data || res.data;
  },

  getOne: async <T>(endpoint: string, id: string): Promise<T> => {
    const res = await axiosClient.get(`${endpoint}/${id}`);
    return res.data.data || res.data;
  },

  create: async <T>(endpoint: string, data: Partial<T>): Promise<T> => {
    const res = await axiosClient.post(endpoint, data);
    return res.data.data || res.data;
  },

  update: async <T>(endpoint: string, id: string, data: Partial<T>): Promise<T> => {
    const res = await axiosClient.patch(`${endpoint}/${id}`, data);
    return res.data.data || res.data;
  },

  remove: async (endpoint: string, id: string): Promise<{ success: boolean; message: string }> => {
    try {
      await axiosClient.delete(`${endpoint}/${id}`);
      return { success: true, message: "Deleted successfully" };
    } catch (err: any) {
      return { success: false, message: err.message || "Failed to delete" };
    }
  },
};
