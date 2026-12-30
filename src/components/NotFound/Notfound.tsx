import { Link } from "react-router-dom";

export default function Notfound() {
  return (
    <section className="not-found-page">
      <section className="not-found-panel">
        <p className="mb-2 text-sm font-bold uppercase text-teal-700">
          Route Posts
        </p>
        <h1 className="text-6xl font-bold text-slate-900">404</h1>
        <p className="mt-3 text-slate-600">This page could not be found.</p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#0c3583] px-5 font-semibold text-white transition hover:bg-[#082b6c]"
        >
          Go to feed
        </Link>
      </section>
    </section>
  );
}
