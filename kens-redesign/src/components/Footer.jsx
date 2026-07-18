import { business } from "../data";

export default function Footer() {
  return (
    <footer className="bg-asphalt2 text-concrete2/60 py-6">
      <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-body">
        <p>© {new Date().getFullYear()} {business.name}. Alberton &amp; Johannesburg.</p>
        <p>{business.phoneDisplay} · {business.email}</p>
      </div>
    </footer>
  );
}
