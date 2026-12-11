import RegisterForm from "../../components/RegisterForm";
import { NOINDEX_ROBOTS } from "../../lib/seo";

// Force dynamic rendering to avoid build timeout
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Станете наш пациент или здрав доброволец – Здраве и Болест",
  description:
    "Изберете дали искате да продължите като пациент или като здрав доброволец.",
  robots: NOINDEX_ROBOTS,
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
