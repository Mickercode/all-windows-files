import Image from "next/image";
import { LoginForm } from "./LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center px-6 -mx-6 lg:-mx-10 -my-8 lg:-my-12">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-10 justify-center">
          <Image
            src="/logo/mark-navy-removebg-preview.png"
            alt="Handel Cores"
            width={36}
            height={36}
            className="h-9 w-auto"
          />
          <span className="font-medium tracking-[0.08em] text-sm text-navy">
            HANDEL CORES
          </span>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <h1 className="text-xl font-medium text-black">Sign in</h1>
          <p className="text-sm text-gray-600 mt-1">
            Admin access only.
          </p>
          <LoginForm from={from} />
        </div>
      </div>
    </div>
  );
}
