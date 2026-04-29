import api from './api';
import type { VideoGeneration } from './types';

export async function generateVideo(data: {
  productTitle: string;
  productDescription: string;
  productImageUrl?: string;
  imageFile?: File;
  templateId?: string;
  customPrompt?: string;
}): Promise<VideoGeneration> {
  const { imageFile, ...rest } = data;

  const response = imageFile
    ? await api.post<any>(
        '/videos/generate',
        (() => {
          const formData = new FormData();
          formData.append('image', imageFile);
          Object.entries(rest).forEach(([key, value]) => {
            if (typeof value === 'string' && value.length > 0) {
              formData.append(key, value);
            }
          });
          return formData;
        })(),
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      )
    : await api.post<any>('/videos/generate', rest);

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
