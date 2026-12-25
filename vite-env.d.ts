declare module "*.svg" {
  import React = require("react");
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

declare module "*.png" {
  const value: string;
  export default value;
}


interface ImportMetaEnv {
  readonly VITE_MY_BANK: string;
  readonly VITE_API_URL: string;
  readonly VITE_PROMOTE_DISCOUNT_NUMBER: string;
  readonly VITE_PROMOTE_DISCOUNT_PERCENT: string;
  readonly VITE_PROMOTE_EXACT_PERCENT: number;
  readonly VITE_PROMOTE_EXACT_NUMBER: number;
  readonly VITE_GOOGLE_MAPS_API_KEY: string;
  readonly VITE_PROMOTE_EXACT_PERCENT_WEEKLY: string;
  // thêm các biến khác ở đây
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}