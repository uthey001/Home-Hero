
import React from 'react';
import { Check, Shield, Wrench, Smartphone, Clock, Home } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Home className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">HjemmeHelten</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button className="text-sm font-medium text-slate-600 hover:text-blue-600">How it Works</button>
            <button className="text-sm font-medium text-slate-600 hover:text-blue-600">Pricing</button>
            <Link href="/login" className="rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
              <span className="text-sm font-medium text-blue-600">Now launching in Oslo & Viken</span>
            </div>
            <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 md:text-6xl lg:text-7xl">
              Your Home, <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">On Autopilot.</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 md:text-xl">
              Stop waiting for things to break. Get a dedicated Digital Caretaker 
              for preventative maintenance, annual check-ups, and instant expert triage.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="h-12 w-full rounded-full bg-blue-600 px-8 font-semibold text-white shadow-lg transition hover:bg-blue-700 hover:shadow-blue-500/25 sm:w-auto">
                Check Availability
              </button>
              <button className="h-12 w-full rounded-full border border-slate-200 bg-white px-8 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto">
                View Plans
              </button>
            </div>
          </div>
        </div>
        
        {/* Abstract shapes/gradient background */}
        <div className="absolute top-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-white opacity-40"></div>
      </section>

      {/* Value Proposition */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Digital Guardian</h3>
              <p className="text-slate-600">
                A 24/7 digital log of your home's health. Store paint codes, manuals, and get 
                reminders for filter changes automatically.
              </p>
            </div>
             {/* Feature 2 */}
             <div className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                <Wrench className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Preventative Visits</h3>
              <p className="text-slate-600">
                We don't just fix breaks. We prevent them. A certified pro visits twice a year 
                (Spring & regular Fall) to check gutters, smoke detectors, and more.
              </p>
            </div>
             {/* Feature 3 */}
             <div className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:shadow-md">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Smartphone className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Instant Triage</h3>
              <p className="text-slate-600">
                Leak under the sink? Don't pay 3000kr for a call-out. Video chat with an expert 
                in minutes to diagnose the issue first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Simple, transparent pricing.</h2>
            <p className="mt-4 text-slate-400">Invest in peace of mind. Cancel anytime.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:max-w-4xl lg:mx-auto">
            {/* Tier 1 */}
            <div className="rounded-3xl border border-slate-700 bg-slate-800/50 p-8 backdrop-blur-sm">
              <div className="mb-4 text-lg font-medium text-slate-400">Digital Guardian</div>
              <div className="mb-8 flex items-baseline">
                <span className="text-4xl font-bold text-white">149 kr</span>
                <span className="ml-2 text-slate-400">/mo</span>
              </div>
              <ul className="mb-8 space-y-4">
                <li className="flex items-center text-slate-300">
                  <Check className="mr-3 h-5 w-5 text-blue-500" /> 24/7 Video Triage
                </li>
                <li className="flex items-center text-slate-300">
                  <Check className="mr-3 h-5 w-5 text-blue-500" /> Digital Home Binder
                </li>
                <li className="flex items-center text-slate-300">
                  <Check className="mr-3 h-5 w-5 text-blue-500" /> Vetted Pro Access
                </li>
                <li className="flex items-center text-slate-500">
                  <Clock className="mr-3 h-5 w-5" /> No physical visits included
                </li>
              </ul>
              <button className="w-full rounded-xl border border-slate-600 bg-transparent py-3 font-semibold text-white transition hover:bg-slate-700">
                Start Guardian
              </button>
            </div>

            {/* Tier 2 (Popular) */}
            <div className="relative rounded-3xl border border-blue-500 bg-slate-800 p-8 shadow-2xl shadow-blue-900/20">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-sm font-bold text-white shadow-sm">
                Most Popular
              </div>
              <div className="mb-4 text-lg font-medium text-blue-400">Autopilot</div>
              <div className="mb-8 flex items-baseline">
                <span className="text-4xl font-bold text-white">749 kr</span>
                <span className="ml-2 text-slate-400">/mo</span>
              </div>
              <ul className="mb-8 space-y-4">
                <li className="flex items-center text-white">
                  <Check className="mr-3 h-5 w-5 text-blue-400" /> <strong>Everything in Guardian</strong>
                </li>
                <li className="flex items-center text-white">
                  <Check className="mr-3 h-5 w-5 text-blue-400" /> 2 Annual "Health Checks" (3hr/ea)
                </li>
                <li className="flex items-center text-white">
                  <Check className="mr-3 h-5 w-5 text-blue-400" /> 50-Point Maintenance List
                </li>
                <li className="flex items-center text-white">
                  <Check className="mr-3 h-5 w-5 text-blue-400" /> Priority Scheduling
                </li>
              </ul>
              <button className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-500">
                Get Autopilot
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 text-center text-slate-500 sm:px-6 lg:px-8">
          <p>© 2024 HjemmeHelten AS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
