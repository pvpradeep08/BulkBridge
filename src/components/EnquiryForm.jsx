import React, { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";
import Sidebar from "./Sidebar";
import { Inbox, Filter, Calendar, Users, Search } from "lucide-react";
import StatsCard from "./enquiry/StatsCard";
import SearchBar from "./enquiry/SearchBar";
import RoleFilter from "./enquiry/RoleFilter";
import EnquiryTable from "./enquiry/EnquiryTable";
import Pagination from "./enquiry/Pagination";



const AdminEnquiries = () => {
  const [activeTab, setActiveTab] = useState("general"); // "general" | "reebok"

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState(null);



  // Sorting
  const [sortField, setSortField] = useState("date");
  const [sortDirection, setSortDirection] = useState("asc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const loadData = async () => {
    const collectionName = activeTab === "general" ? "home_leads" : "bulkbridge_leads";
    const snap = await getDocs(collection(db, collectionName));
    const list = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      submittedAt: doc.data().submittedAt?.toDate() || new Date(),
    }));

    // Sort by date (newest first)
    list.sort((a, b) => b.submittedAt - a.submittedAt);

    // Assign sequential IDs (Newest gets highest number)
    const total = list.length;
    const listWithIds = list.map((item, index) => ({
      ...item,
      enquiryNumber: (total - index) || 0
    }));

    setData(listWithIds);
    setFilteredData(listWithIds);
  };

  useEffect(() => {
    loadData();
  }, [activeTab]);

  // Filter & Search Logic
  useEffect(() => {
    let result = [...data];

    // Search
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter((item) => {
        // Check role
        if (item.role?.toLowerCase().includes(lowerTerm)) return true;

        // Check other fields (flat structure)
        const searchableFields = [
          item.fullName,
          item.email,
          item.mobile,
          item.schoolName,
          item.district
        ];

        return searchableFields.some(val =>
          val && String(val).toLowerCase().includes(lowerTerm)
        );
      });
    }

    // Role Filter
    if (selectedRole) {
      result = result.filter((item) => item.role === selectedRole);
    }

    // Sorting
    result.sort((a, b) => {
      let valA, valB;

      switch (sortField) {
        case "role":
          valA = a.role;
          valB = b.role;
          break;
        case "name":
          valA = a.fullName || "";
          valB = b.fullName || "";
          break;
        case "email":
          valA = a.email || "";
          valB = b.email || "";
          break;
        case "date":
        default:
          valA = a.submittedAt.getTime();
          valB = b.submittedAt.getTime();
          break;
      }

      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    setFilteredData(result);
    setCurrentPage(1); // Reset to first page on filter change
  }, [searchTerm, selectedRole, sortField, sortDirection, data]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const roles = [...new Set(data.map((item) => item.role).filter(Boolean))];

  // Stats
  const totalEnquiries = data.length;
  const newToday = data.filter(item => {
    const today = new Date();
    return item.submittedAt.toDateString() === today.toDateString();
  }).length;

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <Sidebar />

      <div className="flex-1 p-4 md:p-8 overflow-x-hidden">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Enquiries</h1>
          <p className="text-gray-500 mt-1">Manage and track all incoming enquiries</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("general")}
            className={`pb-2 px-4 font-semibold transition-colors ${activeTab === "general"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
              }`}
          >
            General Leads
          </button>
          <button
            onClick={() => setActiveTab("reebok")}
            className={`pb-2 px-4 font-semibold transition-colors ${activeTab === "reebok"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
              }`}
          >
            Reebok Shoes
          </button>
        </div>



        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Enquiries"
            value={totalEnquiries}
            icon={Inbox}
            description="All time received"
          />
          <StatsCard
            title="New Today"
            value={newToday}
            icon={Calendar}
            trend={newToday > 0 ? `+${newToday} today` : "No new enquiries"}
            description="Received in last 24h"
          />
          <StatsCard
            title="Active Roles"
            value={roles.length}
            icon={Users}
            description="Different enquiry types"
          />
        </div>

        {/* Header Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search enquiries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
            />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none shadow-sm min-w-[140px]"
            >
              <option value="">All Roles</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <button
              onClick={() => handleSort("date")}
              className="flex items-center px-4 py-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm whitespace-nowrap"
            >
              <Filter className="h-5 w-5 mr-2 text-gray-500" />
              <span className="text-gray-700 font-medium">Sort by Date</span>
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="space-y-4">
          <EnquiryTable
            data={paginatedData}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            totalItems={filteredData.length}
          />
        </div>

      </div>
    </div>
  );
};

export default AdminEnquiries;
