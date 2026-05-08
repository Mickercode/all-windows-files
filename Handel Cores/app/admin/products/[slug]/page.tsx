import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { getProduct } from "@/lib/admin/queries";
import { ProductForm } from "../ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <PageHeader
        title={product.name}
        description={`Editing product ${product.slug}`}
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/products", label: "Products" },
        ]}
      />
      <ProductForm product={product} />
    </>
  );
}
