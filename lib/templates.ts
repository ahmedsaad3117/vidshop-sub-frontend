import api from './api';
import type { PromptTemplate } from './types';

export async function getTemplates(category?: string): Promise<PromptTemplate[]> {
  const response = await api.get<any>('/templates', {
    params: category ? { category } : undefined,
  });
  const data = response.data?.success ? response.data.data : response.data;
  return Array.isArray(data) ? data : [];
}

export async function getTemplateById(id: string): Promise<PromptTemplate> {
  const response = await api.get<any>(`/templates/${id}`);
  return response.data?.success ? response.data.data : response.data;
}
