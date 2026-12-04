import { useEffect, useState } from 'react';
import { getHealth } from './api/health';

type HealthState = 'checking' | 'healthy' | 'unhealthy';

const healthText: Record<HealthState, string> = {
  checking: '检查中',
  healthy: '正常',
  unhealthy: '异常',
};

function App() {
  const [healthState, setHealthState] =
    useState<HealthState>('checking');

  useEffect(() => {
    let ignoreResult = false;

    async function checkHealth() {
      try {
        const result = await getHealth();

        if (!ignoreResult) {
          setHealthState(result.status === 'ok' ? 'healthy' : 'unhealthy');
        }
      } catch {
        if (!ignoreResult) {
          setHealthState('unhealthy');
        }
      }
    }

    void checkHealth();

    return () => {
      ignoreResult = true;
    };
  }, []);

  return (
    <main>
      <h1>我的系统</h1>
      <p>React 前端骨架已经运行。</p>
      <p>后端状态：{healthText[healthState]}</p>
    </main>
  );
}

export default App;