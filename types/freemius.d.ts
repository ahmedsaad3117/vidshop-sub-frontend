declare global {
  interface Window {
    FS?: {
      Checkout: {
        configure: (config: {
          plugin_id: string;
          public_key: string;
        }) => {
          open: (options: {
            plan_id: string;
            pricing_id?: string;
            email?: string;
            name?: string;
            success?: (data: FreemiusCheckoutResponse) => void;
            cancel?: () => void;
          }) => void;
          close: () => void;
        };
      };
    };
  }
}

interface FreemiusCheckoutResponse {
  user: { id: string; email: string };
  license: { id: string; key: string };
  purchase: { plan_id: string; pricing_id: string };
}

export {};
