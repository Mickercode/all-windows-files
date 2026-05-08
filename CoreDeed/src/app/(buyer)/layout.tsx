import { BuyerShell } from "@/components/buyer/BuyerShell";

/**
 * Buyer portal is multi-tenant: each developer sees their own branding.
 * MVP uses a hardcoded mock — once tenancy lands, resolve from subdomain / slug.
 */
const MOCK_BRAND = {
  name: "Reference Developer",
  logoUrl: undefined,
  primaryColor: "#2563EB",
};

export default function BuyerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BuyerShell brand={MOCK_BRAND}>{children}</BuyerShell>;
}
