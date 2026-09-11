import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createApplication } from "../api/api";

function AddApplication() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "APPLIED",
    appliedDate: "",
    jobDescription: "",
    notes: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      await createApplication(formData);

      navigate("/dashboard");

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }

  };


  return (
    <div className="min-h-screen bg-gray-50">

      <main className="mx-auto max-w-3xl px-6 py-10">

        <div className="rounded-xl border bg-white p-8">

          <h1 className="text-2xl font-bold">
            Add Job Application
          </h1>

          <p className="mt-1 text-gray-500">
            Track a new job application
          </p>


          {error && (
            <div className="mt-5 rounded-lg bg-red-100 p-4 text-red-700">
              {error}
            </div>
          )}


          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            {/* Company */}

            <div>

              <label className="mb-1 block font-medium">
                Company
              </label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Google"
                className="w-full rounded-lg border p-3"
                required
              />

            </div>


            {/* Role */}

            <div>

              <label className="mb-1 block font-medium">
                Role
              </label>

              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g. Software Engineer"
                className="w-full rounded-lg border p-3"
                required
              />

            </div>


            {/* Status */}

            <div>

              <label className="mb-1 block font-medium">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              >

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


            {/* Applied Date */}

            <div>

              <label className="mb-1 block font-medium">
                Applied Date
              </label>

              <input
                type="date"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
              />

            </div>


            {/* Job Description */}

            <div>

              <label className="mb-1 block font-medium">
                Job Description
              </label>

              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                placeholder="Describe the job..."
                rows="4"
                className="w-full rounded-lg border p-3"
              />

            </div>


            {/* Notes */}

            <div>

              <label className="mb-1 block font-medium">
                Notes
              </label>

              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Add notes..."
                rows="4"
                className="w-full rounded-lg border p-3"
              />

            </div>


            {/* Buttons */}

            <div className="flex gap-3 pt-3">

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Add Application"}
              </button>


              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="rounded-lg border px-6 py-3 hover:bg-gray-50"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </main>

    </div>
  );
}

export default AddApplication;