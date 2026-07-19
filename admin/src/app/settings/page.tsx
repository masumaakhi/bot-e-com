"use client";

import React, { useState } from "react";
import { Search, Plus, Edit, Trash2, Shield, UserPlus, Check, X } from "lucide-react";

// Dummy Data
const dummyAdmins = [
  { id: 1, name: "Admin User", email: "admin@botbari.com", role: "Super Admin", status: "Active", lastLogin: "2 mins ago" },
  { id: 2, name: "Jane Smith", email: "jane@botbari.com", role: "Admin", status: "Active", lastLogin: "1 day ago" },
  { id: 3, name: "Robert Johnson", email: "robert@botbari.com", role: "Staff", status: "Inactive", lastLogin: "1 week ago" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("roles");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Settings & Roles</h1>
          <p className="text-[#6d8ea3] text-sm mt-1">Manage system configurations and administrator access.</p>
        </div>
        <button className="bg-[#111111] hover:bg-[#243543] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
          {activeTab === "roles" ? <><UserPlus size={18} /> Add Admin</> : <><Plus size={18} /> Save Changes</>}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-[#e3e8ec]">
        <button 
          onClick={() => setActiveTab("roles")}
          className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'roles' ? 'text-[#111111]' : 'text-[#6d8ea3] hover:text-[#111111]'}`}
        >
          <div className="flex items-center gap-2"><Shield size={16} /> Admin Roles</div>
          {activeTab === 'roles' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4a373] rounded-t-full"></div>}
        </button>
        <button 
          onClick={() => setActiveTab("general")}
          className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'general' ? 'text-[#111111]' : 'text-[#6d8ea3] hover:text-[#111111]'}`}
        >
          General Settings
          {activeTab === 'general' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4a373] rounded-t-full"></div>}
        </button>
      </div>

      <div className="admin-card bg-white">
        {/* Roles Tab */}
        {activeTab === "roles" && (
          <div className="overflow-x-auto">
            <div className="p-4 border-b border-[#e3e8ec] flex items-center bg-[#f4f6f8] m-4 rounded-lg px-3 py-2 max-w-md focus-within:ring-2 focus-within:ring-[#d4a373] transition-all">
              <Search size={18} className="text-[#9cb2c1]" />
              <input 
                type="text" 
                placeholder="Search administrators..." 
                className="bg-transparent border-none outline-none text-sm ml-2 w-full text-[#111111] placeholder:text-[#9cb2c1]"
              />
            </div>
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-[#f4f6f8] text-[#6d8ea3]">
                <tr>
                  <th className="px-5 py-3 font-medium">Administrator</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Last Login</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3e8ec]">
                {dummyAdmins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-[#f9f9f9] transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#e3e8ec] flex items-center justify-center font-bold text-[#4a7189]">
                          {admin.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-[#111111]">{admin.name}</p>
                          <p className="text-xs text-[#6d8ea3]">{admin.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded text-xs font-semibold ${
                        admin.role === 'Super Admin' ? 'bg-purple-100 text-purple-700' :
                        admin.role === 'Admin' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {admin.role}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#6d8ea3]">{admin.lastLogin}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${admin.status === 'Active' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                        <span className="text-[#111111] font-medium">{admin.status}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-[#6d8ea3] hover:text-[#4a7189] hover:bg-[#e3e8ec] rounded-md transition-colors"><Edit size={16} /></button>
                        {admin.role !== 'Super Admin' && (
                          <button className="p-1.5 text-[#6d8ea3] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"><Trash2 size={16} /></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* General Settings Tab */}
        {activeTab === "general" && (
          <div className="p-6 max-w-2xl space-y-6">
            <div>
              <h3 className="text-lg font-bold text-[#111111] mb-4">Store Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">Store Name</label>
                  <input type="text" defaultValue="BotBari" className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373] bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111111] mb-1">Contact Email</label>
                  <input type="email" defaultValue="support@botbari.com" className="w-full border border-[#e3e8ec] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#d4a373] bg-white" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
