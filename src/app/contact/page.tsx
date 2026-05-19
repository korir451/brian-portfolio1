import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass rounded-3xl p-8 md:p-10 border border-white/10">
            <h1 className="text-4xl font-bold">Contact</h1>
            <p className="mt-3 text-white/60 max-w-xl">
              Send a message and I’ll get back to you as soon as possible.
            </p>

            <div className="mt-10 max-w-xl">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

