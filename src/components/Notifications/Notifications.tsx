import { FaBell, FaCheck } from "react-icons/fa";
import Loading from "../Loading/Loading";
import useNotifications from "../../Hooks/useNotifications";
import useMarkNotificationAsRead from "../../Hooks/useMarkNotificationAsRead";
import useMarkAllNotificationsAsRead from "../../Hooks/useMarkAllNotificationsAsRead";

export default function Notifications() {
  const { data, isLoading, isError, error } = useNotifications();
  const markReadMutation = useMarkNotificationAsRead();
  const markAllReadMutation = useMarkAllNotificationsAsRead();
  const hasUnreadNotifications = data?.some(
    (notification) => !(notification.isRead ?? notification.read),
  );

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <p className="mx-auto mt-8 max-w-3xl rounded-xl bg-red-100 p-4 text-center text-red-700">
        {error?.message ?? "Failed to load notifications"}
      </p>
    );
  }

  return (
    <>
      <title>Notification</title>
      <section className="notifications-page mx-auto max-w-3xl px-4 py-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h1 className="flex items-center gap-3 text-2xl font-bold text-slate-900">
            <FaBell className="text-blue-600" />
            Notifications
          </h1>
          <button
            type="button"
            className="btn btn-sm"
            disabled={!hasUnreadNotifications || markAllReadMutation.isPending}
            onClick={() => markAllReadMutation.mutate()}
          >
            Mark all as read
          </button>
        </div>

        {!data?.length ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
            No notifications yet
          </div>
        ) : (
          <div className="space-y-3">
            {data.map((notification) => {
              const isRead = notification.isRead ?? notification.read ?? false;
              const notificationUser =
                notification.actor ?? notification.sender;
              const message =
                notification.message ??
                `${notificationUser?.name ?? "Someone"} ${
                  notification.type ?? "sent you a notification"
                }`;

              return (
                <article
                  key={notification._id}
                  className={`flex items-center gap-4 rounded-2xl border bg-white p-4 ${
                    isRead
                      ? "border-slate-200"
                      : "border-blue-200 bg-blue-50/50"
                  }`}
                >
                  {notificationUser?.photo ? (
                    <img
                      src={notificationUser.photo}
                      alt={notificationUser.name}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <FaBell />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-800">
                      {message}
                    </p>
                    {notification.createdAt && (
                      <p className="mt-1 text-xs text-slate-500">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                  {!isRead && (
                    <button
                      type="button"
                      aria-label="Mark as read"
                      className="btn btn-circle btn-ghost btn-sm text-blue-600"
                      disabled={markReadMutation.isPending}
                      onClick={() => markReadMutation.mutate(notification._id)}
                    >
                      <FaCheck />
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
