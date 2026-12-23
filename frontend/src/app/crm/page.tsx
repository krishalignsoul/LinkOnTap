import { Suspense } from "react";
import Login from "@/app/crm/Auth/login";
import VerifyOtp from "@/app/crm/Auth/verify-otp";

type Props = {
  searchParams: Promise<{ auth?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: Props) {
  const { auth } = await searchParams;
  return { title: auth === "verify-otp" ? "Verify OTP | LinkOnTap CRM" : "CRM Sign In | LinkOnTap" };
}

async function AuthContent({ searchParams }: Props) {
  const { auth } = await searchParams;
  return auth === "verify-otp" ? <VerifyOtp /> : <Login />;
}

export default function CrmPage(props: Props) {
  return (
    <Suspense fallback={null}>
      <AuthContent {...props} />
    </Suspense>
  );
}
