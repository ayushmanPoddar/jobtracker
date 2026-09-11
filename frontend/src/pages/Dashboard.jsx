import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  Calendar,
  TrendingUp,
  Search,
  Filter,
} from "lucide-react";

import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

import {
  getApplications,
  deleteApplication,
} from "../api/api";


function Dashboard() {

  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search, filter and sort
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("NEWEST");


  // Fetch applications
  useEffect(() => {

    async function loadApplications() {

      try {

        const data = await getApplications();

        setApplications(data);

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }

    }

    loadApplications();

  }, []);


  // Statistics

  const totalApplications = applications.length;

  const interviews = applications.filter(
    (application) =>
      application.status === "INTERVIEW"
  ).length;

  const offers = applications.filter(
    (application) =>
      application.status === "OFFER"
  ).length;


  // Delete application

  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) {
      return;
    }


    try {

      await deleteApplication(id);

      setApplications(
        applications.filter(
          (application) =>
            application.id !== id
        )
      );

    } catch (error) {

      setError(error.message);

    }

  };


  // Search + Filter + Sort

  const filteredApplications = applications
    .filter((application) => {

      const searchText = search.toLowerCase();

      const matchesSearch =
        application.company
          ?.toLowerCase()
          .includes(searchText) ||
        application.role
          ?.toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "ALL" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;

    })
    .sort((a, b) => {

      if (sortOrder === "NEWEST") {

        return (
          new Date(b.appliedDate) -
          new Date(a.appliedDate)
        );

      }

      return (
        new Date(a.appliedDate) -
        new Date(b.appliedDate)
      );

    });


  // Status badge styling

  const getStatusStyle = (status) => {

    switch (status) {

      case "APPLIED":
        return "bg-blue-100 text-blue-700";

      case "INTERVIEW":
        return "bg-yellow-100 text-yellow-700";

      case "OFFER":
        return "bg-green-100 text-green-700";

      case "REJECTED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";

    }

  };


  return (

    <div className="min-h-screen bg-gray-50">

      <Navbar />


      <main className="mx-auto max-w-7xl px-6 py-8">


        {/* =========================
            STATISTICS
        ========================== */}

        <div className="grid gap-5 md:grid-cols-3">

          <StatCard
            title="Total Applications"
            value={
              loading
                ? "..."
                : totalApplications
            }
            description="Applications submitted"
            icon={<Briefcase size={20} />}
          />


          <StatCard
            title="Interviews"
            value={
              loading
                ? "..."
                : interviews
            }
            description="Interview invitations"
            icon={<Calendar size={20} />}
          />


          <StatCard
            title="Offers"
            value={
              loading
                ? "..."
                : offers
            }
            description="Job offers received"
            icon={<TrendingUp size={20} />}
          />

        </div>


        {/* =========================
            ERROR
        ========================== */}

        {error && (

          <div className="mt-6 rounded-lg bg-red-100 p-4 text-red-700">

            {error}

          </div>

        )}


        {/* =========================
            APPLICATIONS
        ========================== */}

        <div className="mt-8 rounded-xl border bg-white">


          {/* Header */}

          <div className="border-b px-6 py-5">

            <h2 className="text-lg font-semibold">
              Applications
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track and manage your job applications
            </p>

          </div>


          <div className="p-6">


            {/* =========================
                SEARCH + FILTER + SORT
            ========================== */}

            {!loading &&
              applications.length > 0 && (

                <div className="mb-6 flex flex-col gap-3 md:flex-row">


                  {/* Search */}

                  <div className="relative flex-1">

                    <Search
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="text"
                      placeholder="Search company or role..."
                      value={search}
                      onChange={(e) =>
                        setSearch(e.target.value)
                      }
                      className="w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm outline-none focus:border-gray-400"
                    />

                  </div>


                  {/* Status filter */}

                  <div className="relative">

                    <Filter
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <select
                      value={statusFilter}
                      onChange={(e) =>
                        setStatusFilter(e.target.value)
                      }
                      className="rounded-lg border bg-white py-2.5 pl-9 pr-8 text-sm outline-none"
                    >

                      <option value="ALL">
                        All Status
                      </option>

                      <option value="APPLIED">
                        Applied
                      </option>

                      <option value="INTERVIEW">
                        Interview
                      </option>

                      <option value="OFFER">
                        Offer
                      </option>

                      <option value="REJECTED">
                        Rejected
                      </option>

                    </select>

                  </div>


                  {/* Sort */}

                  <select
                    value={sortOrder}
                    onChange={(e) =>
                      setSortOrder(e.target.value)
                    }
                    className="rounded-lg border bg-white px-4 py-2.5 text-sm outline-none"
                  >

                    <option value="NEWEST">
                      Newest First
                    </option>

                    <option value="OLDEST">
                      Oldest First
                    </option>

                  </select>

                </div>

              )}


            {/* =========================
                LOADING
            ========================== */}

            {loading && (

              <p className="text-gray-500">
                Loading applications...
              </p>

            )}


            {/* =========================
                EMPTY
            ========================== */}

            {!loading &&
              applications.length === 0 && (

                <div className="py-10 text-center">

                  <Briefcase
                    size={40}
                    className="mx-auto mb-3 text-gray-300"
                  />

                  <p className="font-medium text-gray-700">
                    No applications yet
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Start tracking your job applications.
                  </p>

                  <button
                    onClick={() =>
                      navigate("/applications/new")
                    }
                    className="mt-4 rounded-lg bg-black px-4 py-2 text-sm text-white hover:bg-gray-800"
                  >
                    Add Application
                  </button>

                </div>

              )}


            {/* =========================
                NO SEARCH RESULTS
            ========================== */}

            {!loading &&
              applications.length > 0 &&
              filteredApplications.length === 0 && (

                <div className="py-10 text-center">

                  <Search
                    size={36}
                    className="mx-auto mb-3 text-gray-300"
                  />

                  <p className="font-medium text-gray-700">
                    No applications found
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Try changing your search or filter.
                  </p>

                </div>

              )}


            {/* =========================
                APPLICATION LIST
            ========================== */}

            {!loading &&
              filteredApplications.length > 0 && (

                <div className="space-y-4">

                  {filteredApplications.map(
                    (application) => (

                      <div
                        key={application.id}
                        className="rounded-lg border p-4 transition hover:shadow-sm"
                      >


                        {/* Top row */}

                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">


                          {/* Company + Role */}

                          <div>

                            <h3 className="font-semibold">
                              {application.role}
                            </h3>

                            <p className="text-sm text-gray-500">
                              {application.company}
                            </p>

                          </div>


                          {/* Status + Buttons */}

                          <div className="flex flex-wrap items-center gap-3">


                            {/* Status */}

                            <span
                              className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusStyle(
                                application.status
                              )}`}
                            >
                              {application.status}
                            </span>


                            {/* Edit */}

                            <button
                              onClick={() =>
                                navigate(
                                  `/applications/edit/${application.id}`
                                )
                              }
                              className="rounded-lg border px-3 py-1.5 text-sm hover:bg-gray-50"
                            >
                              Edit
                            </button>


                            {/* Delete */}

                            <button
                              onClick={() =>
                                handleDelete(application.id)
                              }
                              className="rounded-lg border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                            >
                              Delete
                            </button>

                          </div>

                        </div>


                        {/* Applied date */}

                        {application.appliedDate && (

                          <p className="mt-3 text-sm text-gray-500">

                            Applied:{" "}
                            {application.appliedDate}

                          </p>

                        )}

                      </div>

                    )
                  )}

                </div>

              )}

          </div>

        </div>

      </main>

    </div>

  );

}


export default Dashboard;