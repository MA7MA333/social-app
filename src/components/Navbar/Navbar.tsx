import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Link, NavLink } from "react-router-dom";
import { FaBell, FaHome, FaLock, FaSignOutAlt, FaUser } from "react-icons/fa";
import useNavbar from "../../Hooks/useNavbar";
import { UserContext } from "../../Context/UserContext";
import useProfile from "../../Hooks/useProfile";

export default function Navbar() {
  const { userToken, setUserToken } = useContext(UserContext);
  const navigate = useNavigate();
  const { data: unreadCount, isError: unreadCountError } = useNavbar(userToken);
  const { data: profile } = useProfile();

  const signOut = () => {
    navigate("/login");
    localStorage.removeItem("userToken");
    setUserToken(null);
  };

  return (
    <>
      <div className="navbar site-navbar fixed inset-x-0 top-0 z-50 px-4 sm:px-8">
        <div className="flex-1">
          <Link to={"/"} className="site-brand flex w-fit items-center">
            <img
              src={`${import.meta.env.BASE_URL}route-logo.png`}
              alt="Route"
              className="h-10 w-10 rounded-2xl object-cover"
            />
            <span className="site-brand-name text-slate-900">Route Posts</span>
          </Link>
        </div>

        {userToken && (
          <nav className="primary-nav absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-lg border md:flex">
            <NavLink
              to={"/"}
              end
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
                  isActive
                    ? "bg-white text-teal-800 shadow-sm"
                    : "text-slate-600 hover:bg-white"
                }`
              }
            >
              <FaHome />
              Feed
            </NavLink>
            <NavLink
              to={"/profile"}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
                  isActive
                    ? "bg-white text-teal-800 shadow-sm"
                    : "text-slate-600 hover:bg-white"
                }`
              }
            >
              <FaUser />
              Profile
            </NavLink>
            <NavLink
              to={"/notifications"}
              className={({ isActive }) =>
                `relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
                  isActive
                    ? "bg-white text-teal-800 shadow-sm"
                    : "text-slate-600 hover:bg-white"
                }`
              }
            >
              <FaBell />
              Notifications
              {unreadCountError ? (
                <span
                  aria-label="Could not load unread notifications"
                  className="absolute right-2 top-1 h-2 w-2 rounded-full bg-red-500"
                />
              ) : (
                (unreadCount ?? 0) > 0 && (
                  <span className="absolute right-2 top-0 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-full bg-red-500 px-1 text-xs text-white">
                    {unreadCount}
                  </span>
                )
              )}
            </NavLink>
          </nav>
        )}

        {userToken && (
          <nav className="mobile-nav" aria-label="Main navigation">
            <NavLink to="/" end>
              <FaHome size={18} />
              <span>Feed</span>
            </NavLink>
            <NavLink to="/profile">
              <FaUser size={18} />
              <span>Profile</span>
            </NavLink>
            <NavLink to="/notifications" className="relative">
              <FaBell size={18} />
              <span>Alerts</span>
              {(unreadCount ?? 0) > 0 && (
                <span className="absolute right-2 top-0 flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                  {unreadCount}
                </span>
              )}
            </NavLink>
          </nav>
        )}

        <div className="ml-auto flex items-center gap-5 text-sm font-semibold">
          {userToken ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="navbar-avatar-trigger btn btn-ghost btn-circle avatar"
              >
                <div className="navbar-avatar-frame">
                  <img
                    alt={profile?.name ?? "Profile"}
                    src={profile?.photo}
                    className="navbar-avatar-image"
                  />
                </div>
              </div>
              <div
                tabIndex={-1}
                className="profile-menu dropdown-content z-1 mt-3"
              >
                <div className="profile-menu-header">
                  <div className="profile-menu-avatar-frame">
                    <img
                      src={profile?.photo}
                      alt=""
                      className="profile-menu-avatar"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {profile?.name ?? "Your profile"}
                    </p>
                    <p className="truncate text-xs font-medium text-slate-500">
                      {profile?.username
                        ? `@${profile.username}`
                        : "Route Posts"}
                    </p>
                  </div>
                </div>
                <div className="profile-menu-actions">
                  <Link to={"/profile"} className="profile-menu-item">
                    <FaUser aria-hidden="true" />
                    Profile
                  </Link>
                  <Link to={"/changePassword"} className="profile-menu-item">
                    <FaLock aria-hidden="true" />
                    Change Password
                  </Link>
                  <button
                    type="button"
                    onClick={() => signOut()}
                    className="profile-menu-item profile-menu-logout"
                  >
                    <FaSignOutAlt aria-hidden="true" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="ml-auto">
              <ul className="guest-nav flex">
                <li>
                  <Link to={"register"}>Register</Link>
                </li>
                <li>
                  <Link to={"login"}>Login</Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
