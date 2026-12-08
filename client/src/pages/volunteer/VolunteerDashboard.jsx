import { MapPin, Truck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function VolunteerDashboard() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase text-amber-800">
              <Truck className="h-3.5 w-3.5" />
              Volunteer Workspace
            </span>
            <h1 className="mt-3 text-2xl font-bold text-slate-900">
              Welcome, {user?.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Pick up claimed surplus food from donors and deliver it safely to NGOs.
            </p>
          </div>
          <span className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800">
            Phase 3 Module Placeholder
          </span>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
            <MapPin className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 font-semibold text-slate-900">Open Pickup Requests</h2>
            <p className="mt-1 text-sm text-slate-600">
              Teammate workspace for accepting nearby claimed food deliveries (`/api/claims`).
            </p>
          </div>
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5">
            <Truck className="h-6 w-6 text-amber-600" />
            <h2 className="mt-3 font-semibold text-slate-900">Active &amp; Completed Runs</h2>
            <p className="mt-1 text-sm text-slate-600">
              Update transit status from picked-up to delivered and view rescue impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
