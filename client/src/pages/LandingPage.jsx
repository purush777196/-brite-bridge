import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  HandHeart,
  HeartHandshake,
  PackageCheck,
  Truck,
  Users,
  Utensils,
} from 'lucide-react';
import { getDashboardPath, useAuth } from '../context/AuthContext';

const LIVE_STATS = [
  { label: 'Meals Rescued', value: '0', icon: Utensils, accent: 'text-emerald-600 bg-emerald-50' },
  { label: 'Active Food Donors', value: '0', icon: Building2, accent: 'text-amber-600 bg-amber-50' },
  { label: 'Partner NGOs', value: '0', icon: HandHeart, accent: 'text-emerald-600 bg-emerald-50' },
  { label: 'Active Volunteers', value: '0', icon: Users, accent: 'text-amber-600 bg-amber-50' },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Donors List Surplus Food',
    description:
      'Restaurants, hostels, and caterers post fresh surplus meals with quantity, pickup window, and location in seconds.',
    icon: PackageCheck,
    badgeColor: 'bg-emerald-100 text-emerald-700',
  },
  {
    step: '02',
    title: 'NGOs Claim Available Meals',
    description:
      'Verified NGOs browse nearby listings in real time and reserve food batches that match their community demand.',
    icon: HeartHandshake,
    badgeColor: 'bg-amber-100 text-amber-700',
  },
  {
    step: '03',
    title: 'Volunteers Bridge the Delivery',
    description:
      'Local volunteers pick up claimed meals from donors and deliver them safely to partner NGOs before food goes to waste.',
    icon: Truck,
    badgeColor: 'bg-emerald-100 text-emerald-700',
  },
];

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Collaborative Surplus Food Rescue
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Turn Surplus Meals into{' '}
              <span className="text-emerald-600">Community Nourishment</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Bite Bridge connects restaurants, hostels, and caterers with verified NGOs and
              volunteers so fresh surplus food reaches people who need it—not landfills.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {user ? (
                <Link
                  to={getDashboardPath(user.role)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600"
                >
                  Go to Your Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600 sm:w-auto"
                  >
                    Join Bite Bridge
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-amber-400 hover:bg-amber-50 sm:w-auto"
                  >
                    Sign In to Your Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Live-Ready Impact Stat Cards (Phase 4 placeholder zeros) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Platform Impact Snapshot
          </h2>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            Live stats connect in Phase 4
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LIVE_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">{stat.label}</span>
                  <span className={`rounded-xl p-2 ${stat.accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-3 text-3xl font-bold text-slate-900">{stat.value}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works 3-Step Flow */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">How Bite Bridge Works</h2>
          <p className="mt-2 text-slate-600">
            Three coordinated steps from kitchen surplus to community tables.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold tracking-wide ${item.badgeColor}`}
                  >
                    STEP {item.step}
                  </span>
                  <Icon className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
