// app/productinfo/[gs1]/[gtin]/page.tsx

import ProductInfoView from "@/components/pages/investor-new/new-components/ProductInfo";


export const dynamic = "force-dynamic"; // if needed for SSR

export default async function ProductInfoPage() {

  return (
    <ProductInfoView />
  );
}