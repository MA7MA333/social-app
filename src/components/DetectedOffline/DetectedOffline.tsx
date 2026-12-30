import { MdWifiOff } from "react-icons/md";

export default function DetectedOffline() {
  return (
    <>
      <div className="fixed inset-0 z-9999 flex h-dvh w-screen items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm">
        <div className="offline-panel text-white">
          <span className="flex size-14 items-center justify-center rounded-full bg-white/10 text-2xl text-amber-300">
            <MdWifiOff />
          </span>
          <h1 className="text-2xl font-bold">You are offline</h1>
          <p className="text-sm text-slate-300">
            Check your internet connection and try again.
          </p>
        </div>
      </div>
    </>
  );
}
