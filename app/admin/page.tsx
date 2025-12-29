
import React from 'react';
import { Users, Map, CheckCircle, AlertCircle, Search, MoreHorizontal } from 'lucide-react';

export default function AdminDashboard() {
    const subscribers = [
        { id: '1', name: 'Ola Nordmann', address: 'Karl Johans gate 1, 0154 Oslo', tier: 'Autopilot', status: 'Active', nextVisit: 'Apr 12' },
        { id: '2', name: 'Kari Hansen', address: 'Storgata 12, 0155 Oslo', tier: 'Guardian', status: 'Active', nextVisit: '-' },
        { id: '3', name: 'Per Olsen', address: 'Bogstadveien 30, 0355 Oslo', tier: 'Autopilot', status: 'Pending', nextVisit: 'Apr 12' },
        { id: '4', name: 'Espen Askeladd', address: 'Eventyrveien 9, 0777 Oslo', tier: 'Concierge', status: 'Active', nextVisit: 'Mar 20' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            {/* Top Nav */}
            <nav className="border-b border-slate-200 bg-white px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                        <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-900 text-white">
                            <Users className="h-5 w-5" />
                        </div>
                        HjemmeHelten Admin
                    </div>
                    <div className="text-sm text-slate-500">Logged in as Operations Manager</div>
                </div>
            </nav>

            <div className="p-8">
                <div className="mb-8 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-slate-900">Operations Control</h1>
                    <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                        Export Report
                    </button>
                </div>

                {/* Stats Row */}
                <div className="mb-8 grid gap-6 md:grid-cols-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="text-sm font-medium text-slate-500">Total Subscribers</div>
                        <div className="mt-2 text-3xl font-bold text-slate-900">142</div>
                        <div className="mt-1 text-sm text-green-600">+12 this week</div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="text-sm font-medium text-slate-500">MRR</div>
                        <div className="mt-2 text-3xl font-bold text-slate-900">138k kr</div>
                        <div className="mt-1 text-sm text-green-600">+8.4%</div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="text-sm font-medium text-slate-500">Pending Issues</div>
                        <div className="mt-2 text-3xl font-bold text-slate-900">3</div>
                        <div className="mt-1 text-sm text-orange-600">Requires triage</div>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="text-sm font-medium text-slate-500">Visits Scheduled</div>
                        <div className="mt-2 text-3xl font-bold text-slate-900">28</div>
                        <div className="mt-1 text-sm text-blue-600">Next 7 days</div>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Main CRM Table */}
                    <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <h2 className="font-semibold text-slate-900">Recent Subscribers</h2>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="rounded-lg border border-slate-200 py-1.5 pl-9 pr-4 text-sm focus:border-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Customer</th>
                                        <th className="px-6 py-3 font-medium">Plan</th>
                                        <th className="px-6 py-3 font-medium">Status</th>
                                        <th className="px-6 py-3 font-medium">Next Visit</th>
                                        <th className="px-6 py-3 font-medium"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {subscribers.map((sub) => (
                                        <tr key={sub.id} className="hover:bg-slate-50">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-slate-900">{sub.name}</div>
                                                <div className="text-xs text-slate-500">{sub.address}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium 
                          ${sub.tier === 'Concierge' ? 'bg-purple-100 text-purple-700' :
                                                        sub.tier === 'Autopilot' ? 'bg-blue-100 text-blue-700' :
                                                            'bg-slate-100 text-slate-700'}`}>
                                                    {sub.tier}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium
                          ${sub.status === 'Active' ? 'text-green-700 bg-green-50' : 'text-orange-700 bg-orange-50'}`}>
                                                    <span className={`h-1.5 w-1.5 rounded-full ${sub.status === 'Active' ? 'bg-green-600' : 'bg-orange-600'}`}></span>
                                                    {sub.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-slate-600">{sub.nextVisit}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-slate-400 hover:text-slate-600">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Route Density Visualizer */}
                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-200 px-6 py-4">
                            <h2 className="flex items-center gap-2 font-semibold text-slate-900">
                                <Map className="h-4 w-4 text-blue-600" />
                                Route Efficiency (Pilot Area)
                            </h2>
                        </div>
                        <div className="p-6">
                            <div className="mb-6 flex items-center justify-between rounded-lg bg-slate-50 p-4">
                                <div>
                                    <div className="text-2xl font-bold text-slate-900">92%</div>
                                    <div className="text-xs text-slate-500">Travel Efficiency</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-blue-600">0355</div>
                                    <div className="text-xs text-slate-500">Postal Code (Majorstuen)</div>
                                </div>
                            </div>

                            <h3 className="mb-3 text-sm font-medium text-slate-900">Upcoming Cluster Visits</h3>
                            <div className="space-y-4">
                                <div className="relative border-l-2 border-slate-200 pl-4">
                                    <div className="mb-1 text-sm font-medium text-slate-900">April 12 - Oslo West</div>
                                    <div className="text-xs text-slate-500">Tech: Thomas A.</div>
                                    <div className="mt-2 flex gap-1">
                                        <span className="inline-block h-2 w-8 rounded-full bg-blue-500"></span>
                                        <span className="inline-block h-2 w-8 rounded-full bg-blue-500"></span>
                                        <span className="inline-block h-2 w-8 rounded-full bg-blue-500"></span>
                                        <span className="inline-block h-2 w-8 rounded-full bg-slate-200"></span>
                                    </div>
                                    <div className="mt-1 text-xs text-slate-500">3/4 Slots Booked</div>
                                </div>
                                <div className="relative border-l-2 border-slate-200 pl-4">
                                    <div className="mb-1 text-sm font-medium text-slate-900">April 13 - Oslo Center</div>
                                    <div className="text-xs text-slate-500">Tech: Thomas A.</div>
                                    <div className="mt-2 flex gap-1">
                                        <span className="inline-block h-2 w-8 rounded-full bg-blue-500"></span>
                                        <span className="inline-block h-2 w-8 rounded-full bg-blue-500"></span>
                                        <span className="inline-block h-2 w-8 rounded-full bg-slate-200"></span>
                                        <span className="inline-block h-2 w-8 rounded-full bg-slate-200"></span>
                                    </div>
                                    <div className="mt-1 text-xs text-slate-500">2/4 Slots Booked</div>
                                </div>
                            </div>

                            <button className="mt-6 w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                                Open Map View
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
