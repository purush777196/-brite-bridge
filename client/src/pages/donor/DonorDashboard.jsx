import { Building2, ClipboardList, PlusCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function DonorDashboard() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase text-emerald-800">
              <Building2 className="h-3.5 w-3.5" />
              Donor Workspace
            </span>
            <h1 className="mt-3 text-2xl font-bold text-slate-900">
              Welcome, {user?.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {user?.organizationName
                ? `Representing ${user.organizationName}`
                : 'Ready to share surplus food with nearby NGOs.'}
            </p>
          </div>
          <span className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800">
            Phase 2 Module Placeholder
          </span>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
            <PlusCircle className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 font-semibold text-slate-900">Post Surplus Food</h2>
            <p className="mt-1 text-sm text-slate-600">
              Teammate workspace for creating food listings with servings, expiry time, and pickup
              instructions (`/api/food`).
            </p>
          </div>
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
            <ClipboardList className="h-6 w-6 text-amber-600" />
            <h2 className="mt-3 font-semibold text-slate-900">Active Donations &amp; History</h2>
            <p className="mt-1 text-sm text-slate-600">
              Track claimed batches, pickup statuses, and completed meal donations here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
