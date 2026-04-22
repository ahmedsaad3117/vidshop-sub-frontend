import api from './api';
import type { VideoGeneration } from './types';

export async function generateVideo(data: {
  productTitle: string;
  productDescription: string;
  productImageUrl: string;
  templateId?: string;
  customPrompt?: string;
}): Promise<VideoGeneration> {
  const response = await api.post<any>('/videos/generate', data);
  return response.data?.success ? response.data.data : response.data;
}

export async function getMyVideos(params?: {
  page?: number;
  limit?: number;
  status?: string;
}): Promise<{ data: VideoGeneration[]; total: number }> {
  const response = await api.get<any>('/videos', {
    params,
  });
  return response.data?.success ? response.data.data : response.data;
}

export async function getVideoById(id: string): Promise<VideoGeneration> {
  const response = await api.get<any>(`/videos/${id}`);
  return response.data?.success ? response.data.data : response.data;
}
