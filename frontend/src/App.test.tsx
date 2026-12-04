import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('应该显示系统标题', () => {
    render(<App />);

    const title = screen.getByRole('heading', {
      name: '我的系统',
    });

    expect(title).toBeInTheDocument();
  });
});