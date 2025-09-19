import { ProductPageContent } from "@/components/ProductPageContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Catalog",
  description: "Browse our collection of products",
};

export default function Home() {
  return <ProductPageContent />;
}
