import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { getHealth } from './api/health';

vi.mock('./api/health', () => ({
  getHealth: vi.fn(),
}));

const mockedGetHealth = vi.mocked(getHealth);

describe('App', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('应该显示系统标题和检查中状态', () => {
    mockedGetHealth.mockReturnValue(
      new Promise<never>(() => {
        // 让请求一直处于等待状态，用于测试加载中的页面。
      }),
    );

    render(<App />);

    expect(
      screen.getByRole('heading', { name: '我的系统' }),
    ).toBeInTheDocument();
    expect(screen.getByText('后端状态：检查中')).toBeInTheDocument();
  });

  it('后端返回 ok 时应该显示正常', async () => {
    mockedGetHealth.mockResolvedValue({ status: 'ok' });

    render(<App />);

    expect(
      await screen.findByText('后端状态：正常'),
    ).toBeInTheDocument();
  });

  it('请求失败时应该显示异常', async () => {
    mockedGetHealth.mockRejectedValue(new Error('网络连接失败'));

    render(<App />);

    expect(
      await screen.findByText('后端状态：异常'),
    ).toBeInTheDocument();
  });
});