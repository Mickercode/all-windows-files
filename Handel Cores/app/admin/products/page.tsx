import Link from "next/link";
import { Plus } from "lucide-react";
import { AdminButton } from "@/components/admin/AdminButton";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusPill } from "@/components/admin/StatusPill";
import { listProducts } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function ProductsListPage() {
  const products = await listProducts();
  return (
    <>
      <PageHeader
        title="Products"
        description="Labs portfolio entries shown on /labs and used in Programme."
        actions={
          <AdminButton href="/admin/products/new">
            <Plus className="h-3.5 w-3.5" />
            New product
          </AdminButton>
        }
      />

      {products.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
          <h3 className="text-base font-medium text-black">No products yet</h3>
          <p className="text-sm text-gray-600 mt-1">Add your first Labs product.</p>
          <div className="mt-6">
            <AdminButton href="/admin/products/new">
              <Plus className="h-3.5 w-3.5" />
              New product
            </AdminButton>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-xs uppercase tracking-wider text-gray-500">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Case study</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/products/${p.slug}`}
                      className="font-medium text-black hover:text-blue"
                    >
                      {p.name}
                    </Link>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {p.slug}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <StatusPill
                      text={p.status}
                      tone={p.status === "Live" ? "green" : "blue"}
                    />
                  </td>
                  <td className="px-5 py-3 text-gray-600 text-xs">
                    {p.case_study_slug ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
