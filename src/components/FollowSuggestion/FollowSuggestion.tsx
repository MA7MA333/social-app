import { useState } from "react";
import { FaSearch, FaUserPlus, FaUsers } from "react-icons/fa";
import useFollowSuggestion from "../../Hooks/useFollowSuggestion";
import useFollowUser from "../../Hooks/useFollowUser";

export default function FollowSuggestion() {
  const [search, setSearch] = useState("");
  const [showMore, setShowMore] = useState(false);
  const { data, isLoading, isError, error } = useFollowSuggestion();
  const followMutation = useFollowUser();

  const filteredSuggestions = data?.filter((user) =>
    `${user.name} ${user.username}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const visibleSuggestions = showMore
    ? filteredSuggestions
    : filteredSuggestions?.slice(0, 5);
  const hasMoreSuggestions = (filteredSuggestions?.length ?? 0) > 5;

  return (
    <aside className="suggestions-panel flex h-[80vh] max-h-175 w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-20">
      <div className="mb-4 flex shrink-0 items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <FaUsers className="text-blue-500" />
          Suggested Friends
        </h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          {data?.length ?? 0}
        </span>
      </div>

      <label className="mb-3 flex shrink-0 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-400">
        <FaSearch className="shrink-0" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search friends..."
          className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </label>

      {isLoading && (
        <p className="py-4 text-center text-sm text-slate-500">Loading...</p>
      )}

      {isError && (
        <p className="py-4 text-center text-sm text-red-600">
          {error?.message ?? "Failed to load suggestions"}
        </p>
      )}

      {!isLoading && !isError && filteredSuggestions?.length === 0 && (
        <p className="py-4 text-center text-sm text-slate-500">
          No suggestions found
        </p>
      )}

      <div className="relative min-h-0 flex-1">
        <div className="follow-suggestions-scroll h-full space-y-2 overflow-y-auto pr-1">
          {visibleSuggestions?.map((user) => (
            <div
              key={user._id}
              className="rounded-2xl border border-slate-200 p-2.5"
            >
              <div className="flex items-center gap-2">
                <img
                  src={user.photo}
                  alt={user.name}
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {user.name}
                  </p>
                  <p className="truncate text-sm text-slate-500">
                    @{user.username}
                  </p>
                </div>
                <button
                  type="button"
                  className="flex cursor-pointer shrink-0 items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-100 disabled:opacity-50"
                  disabled={followMutation.isPending}
                  onClick={() => followMutation.mutate(user._id)}
                >
                  <FaUserPlus />
                  Follow
                </button>
              </div>
              {user.followersCount !== undefined && (
                <p className="mt-1 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-500">
                  {user.followersCount} followers
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {!isLoading && !isError && hasMoreSuggestions && (
        <button
          type="button"
          aria-expanded={showMore}
          onClick={() => setShowMore(!showMore)}
          className="mt-4 w-full cursor-pointer shrink-0 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          {showMore ? "View less" : "View more"}
        </button>
      )}
    </aside>
  );
}
