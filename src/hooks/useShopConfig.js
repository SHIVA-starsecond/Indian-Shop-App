import { useCallback, useEffect, useState } from 'react';
import { applyThemeColors } from '../utils/theme';

export function useShopConfig() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadConfig = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/shopConfig.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Unable to load shopConfig.json (HTTP ${response.status})`);
      }
      const data = await response.json();
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid shopConfig.json format');
      }

      if (data.isSubscriptionActive !== false) {
        applyThemeColors(data.themeColors);
        if (data.shop?.name) {
          document.title = data.shop.tagline
            ? `${data.shop.name} — ${data.shop.tagline}`
            : data.shop.name;
        }
      } else {
        document.title = 'Website Temporarily Unavailable';
      }

      setConfig(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load shop configuration');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  return { config, loading, error, reload: loadConfig };
}
