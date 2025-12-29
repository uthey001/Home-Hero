
import React from 'react';
import Link from 'next/link';
import { Home, Calendar, Activity, Box, Settings, LogOut, Plus } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-slate-200 bg-white hidden md:block">
                <div className="flex h-16 items-center border-b border-slate-200 px-6">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                        <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-white">
                            <Home className="h-4 w-4" />
                        </div>
                        HjemmeHelten
                    </div>
                </div>
                <nav className="p-4 space-y-1">
                    <Link href="/dashboard" className="flex items-center gap-3 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
                        <Activity className="h-5 w-5" /> Overview
                    </Link>
                    <Link href="/dashboard/assets" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <Box className="h-5 w-5" /> Asset Log
                    </Link>
                    <Link href="/dashboard/schedule" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <Calendar className="h-5 w-5" /> Schedule
                    </Link>
                    <Link href="/dashboard/settings" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <Settings className="h-5 w-5" /> Settings
                    </Link>
                </nav>
                <div className="absolute bottom-4 left-0 w-full px-4">
                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                        <LogOut className="h-5 w-5" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1">
                <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
                    <h1 className="text-xl font-semibold text-slate-900">My Home</h1>
                    <div className="h-8 w-8 rounded-full bg-slate-200"></div>
                </header>

                <div className="p-8">
                    {/* Health Status Cards */}
                    <div className="mb-8 grid gap-6 md:grid-cols-3">
                        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="font-medium text-slate-500">Home Health</h3>
                                <Activity className="h-5 w-5 text-green-500" />
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold text-slate-900">98%</span>
                                <span className="text-sm font-medium text-green-600">Excellent</span>
                            </div>
                            <div className="mt-4 h-2 w-full rounded-full bg-slate-100">
                                <div className="h-2 w-[98%] rounded-full bg-green-500"></div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="font-medium text-slate-500">Next Visit</h3>
                                <Calendar className="h-5 w-5 text-blue-500" />
                            </div>
                            <div className="text-2xl font-bold text-slate-900">April 12</div>
                            <div className="text-sm text-slate-500">Spring Checkup (Confirmed)</div>
                            <button className="mt-4 text-sm font-medium text-blue-600 hover:underline">Reschedule</button>
                        </div>

                        <div className="rounded-xl border border-blue-50 bg-blue-50/50 p-6 shadow-sm">
                            <h3 className="mb-2 font-medium text-blue-900">Need Help?</h3>
                            <p className="mb-4 text-sm text-blue-700">Connect with an expert instantly for a video triage.</p>
                            <button className="w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white shadow hover:bg-blue-700">
                                Start Video Call
                            </button>
                        </div>
                    </div>

                    {/* Recent Activity / Assets */}
                    <div className="grid gap-6 lg:grid-cols-2">
                        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                                <h3 className="font-semibold text-slate-900">Asset Log</h3>
                                <button className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700">
                                    <Plus className="h-4 w-4" /> Add New
                                </button>
                            </div>
                            <div className="p-6">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 rounded-lg border border-slate-100 p-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                                            <Box className="h-5 w-5 text-slate-500" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-slate-900">HVAC System</div>
                                            <div className="text-sm text-slate-500">Filter changed: Dec 2024</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 rounded-lg border border-slate-100 p-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                                            <Box className="h-5 w-5 text-slate-500" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-slate-900">Main Fuse Box</div>
                                            <div className="text-sm text-slate-500">Last inspection: Aug 2024</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 rounded-lg border border-slate-100 p-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                                            <Box className="h-5 w-5 text-slate-500" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-slate-900">Water Heater</div>
                                            <div className="text-sm text-slate-500">Installed: 2018 (Check Anode)</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 px-6 py-4">
                                <h3 className="font-semibold text-slate-900">Maintenance Checklist</h3>
                            </div>
                            <div className="p-6">
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" checked readOnly />
                                        <span className="text-sm text-slate-500 line-through">Check Smoke Detectors</span>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" checked readOnly />
                                        <span className="text-sm text-slate-500 line-through">Bleed Radiators</span>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                        <span className="text-sm text-slate-700">Clean Gutter Downspouts</span>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                        <span className="text-sm text-slate-700">Inspect Window Seals</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
