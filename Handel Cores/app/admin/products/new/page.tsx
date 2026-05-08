import { PageHeader } from "@/components/admin/PageHeader";
import { ProductForm } from "../ProductForm";

export default function NewProductPage() {
  return (
    <>
      <PageHeader
        title="New product"
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/products", label: "Products" },
        ]}
      />
      <ProductForm />
    </>
  );
}
