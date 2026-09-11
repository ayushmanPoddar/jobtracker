import { Briefcase, LogOut, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();


  const handleLogout = () => {

    // Remove JWT from browser storage
    localStorage.removeItem("token");

    // Send user back to login
    navigate("/login", { replace: true });

  };


  return (

    <nav className="border-b bg-white">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">


        {/* Logo */}

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-3 text-left"
        >

          <div className="rounded-xl bg-gray-100 p-3">

            <Briefcase size={26} />

          </div>


          <div>

            <h1 className="text-xl font-bold">
              Job Tracker
            </h1>

            <p className="text-sm text-gray-500">
              Track your job applications
            </p>

          </div>

        </button>


        {/* Right side */}

        <div className="flex items-center gap-3">


          {/* Add Application */}

          <button
            onClick={() => navigate("/applications/new")}
            className="flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
          >

            <Plus size={18} />

            <span>
              Add Application
            </span>

          </button>


          {/* Logout */}

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-100 hover:text-black"
          >

            <LogOut size={18} />

            <span>
              Logout
            </span>

          </button>


        </div>

      </div>

    </nav>

  );

}


export default Navbar;