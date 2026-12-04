export interface HealthResponse {
  status: string;
}

export async function getHealth(): Promise<HealthResponse> {
  const response = await fetch('/api/health');

  if (!response.ok) {
    throw new Error(`健康检查请求失败：${response.status}`);
  }

  return (await response.json()) as HealthResponse;
}