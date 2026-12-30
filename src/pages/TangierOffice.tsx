import { useWhatsApp } from "@/hooks/useWhatsApp";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { servicePages } from "@/data/servicePages";
import routes from "@/seo/routes.json";

const office = routes["/bureau-tanger"];

export default function TangierOffice() {
  const whatsappUrl = useWhatsApp();
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
        <h1 className="mb-6 text-4xl font-bold text-nexia-primary md:text-5xl">{office.h1}</h1>
        <p className="mb-8 max-w-2xl text-lg text-slate-700">{office.officeIntro}</p>
        <section className="max-w-2xl border-l-4 border-nexia-secondary bg-slate-50 p-6 sm:p-8">
          <h2 className="mb-3 text-xl font-semibold text-nexia-primary">Adresse du bureau</h2>
          <address className="mb-6 not-italic text-slate-700">
            {office.officeAddress.streetAddress}, {office.officeAddress.addressLocality}
          </address>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${office.officePhone.number}`} data-tracking-location="tanger_office_phone" className="inline-flex bg-nexia-primary px-5 py-3 font-semibold text-white">
              Appeler le {office.officePhone.label}
            </a>
            <a href={whatsappUrl} data-tracking-location="tanger_office_whatsapp" className="inline-flex border border-nexia-primary px-5 py-3 font-semibold text-nexia-primary">
              WhatsApp
            </a>
            <Link to="/contact/" className="inline-flex px-5 py-3 font-semibold text-nexia-primary underline">
              Formulaire de contact
            </Link>
          </div>
        </section>
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold text-nexia-primary">Nos services</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {servicePages.map(({ slug, title }) => (
              <li key={slug}>
                <Link to={`/${slug}/`} className="block border px-4 py-3 text-nexia-primary underline">
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold text-nexia-primary">Questions fréquentes</h2>
          {office.officeFaq.map(({ question, answer }) => (
            <article key={question} className="border-b py-4">
              <h3 className="font-semibold text-nexia-primary">{question}</h3>
              <p className="mt-2 text-slate-700">{answer}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
