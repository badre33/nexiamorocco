import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import routes from "@/seo/routes.json";

const office = routes["/bureau-tanger"];

export default function TangierOffice() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
        <h1 className="mb-6 text-4xl font-bold text-nexia-primary md:text-5xl">{office.h1}</h1>
        <p className="mb-8 max-w-2xl text-lg text-slate-700">{office.description}</p>
        <section className="max-w-2xl border-l-4 border-nexia-secondary bg-slate-50 p-6 sm:p-8">
          <h2 className="mb-3 text-xl font-semibold text-nexia-primary">Adresse du bureau</h2>
          <address className="mb-6 not-italic text-slate-700">
            {office.officeAddress.streetAddress}, {office.officeAddress.addressLocality}
          </address>
          <Link to="/contact" className="inline-flex bg-nexia-primary px-5 py-3 font-semibold text-white">
            Contacter le cabinet
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
