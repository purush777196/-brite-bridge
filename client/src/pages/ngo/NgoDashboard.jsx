import { Clock, HandHeart, Search, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function NgoDashboard() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase text-emerald-800">
                <HandHeart className="h-3.5 w-3.5" />
                NGO Workspace
              </span>
              {user?.isVerified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified NGO
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800">
                  <Clock className="h-3.5 w-3.5" />
                  Pending Admin Verification
                </span>
              )}
            </div>
            <h1 className="mt-3 text-2xl font-bold text-slate-900">
              Welcome, {user?.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {user?.organizationName
                ? `Organization: ${user.organizationName}`
                : 'Discover and claim surplus food listings for your community.'}
            </p>
          </div>
          <span className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800">
            Phase 3 Module Placeholder
          </span>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
            <Search className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 font-semibold text-slate-900">Available Surplus Feed</h2>
            <p className="mt-1 text-sm text-slate-600">
              Teammate workspace for browsing available food donations and claiming batches
              (`/api/food`, `/api/claims`).
            </p>
          </div>
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
            <HandHeart className="h-6 w-6 text-amber-600" />
            <h2 className="mt-3 font-semibold text-slate-900">Claimed Meals &amp; Deliveries</h2>
            <p className="mt-1 text-sm text-slate-600">
              Monitor volunteer pickup assignments and confirm food receipt.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
