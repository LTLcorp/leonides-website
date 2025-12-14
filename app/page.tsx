export default function Home() {
  return (
    <main className="min-h-screen bg-leonidesBlue text-white">
      {/* Hero Section */}
      <section className="px-6 md:px-12 py-28 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-leonidesGold drop-shadow-lg">
          Leonides Trans Logistics Corp
        </h1>
        <p className="mt-6 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
          Your cargo, our commitment — specializing in time-sensitive, 
          cell & gene therapy transport, high-value freight, and 
          temperature-controlled logistics across the nation.
        </p>

        <div className="mt-10">
          <a
            href="/contact"
            className="px-10 py-4 bg-leonidesGold text-black font-semibold rounded-lg shadow-lg hover:bg-yellow-400 transition"
          >
            Request a Quote
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white text-black py-20 px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-leonidesBlue">
          Specialized Logistics Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">

          <div className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-gray-50">
            <h3 className="text-xl font-semibold text-leonidesBlue">
              Time-Sensitive Freight
            </h3>
            <p className="mt-2">
              Expedited and overnight freight tailored to urgent delivery timelines.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-gray-50">
            <h3 className="text-xl font-semibold text-leonidesBlue">
              Cell & Gene Therapy Logistics
            </h3>
            <p className="mt-2">
              Secure, compliant, temperature-controlled transport for advanced therapy materials.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-gray-50">
            <h3 className="text-xl font-semibold text-leonidesBlue">
              High-Value Freight
            </h3>
            <p className="mt-2">
              Insured and protected transport for lab equipment, medical devices, and premium cargo.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-gray-50">
            <h3 className="text-xl font-semibold text-leonidesBlue">
              Nationwide Carrier Network
            </h3>
            <p className="mt-2">
              Access to vetted LTL & FTL carriers covering all U.S. regions.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-gray-50">
            <h3 className="text-xl font-semibold text-leonidesBlue">
              Temperature-Controlled Shipments
            </h3>
            <p className="mt-2">
              Cold chain solutions ensuring product integrity throughout transit.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-gray-50">
            <h3 className="text-xl font-semibold text-leonidesBlue">
              White-Glove Service
            </h3>
            <p className="mt-2">
              Tailored, hands-on delivery solutions for sensitive or fragile items.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 py-24 text-center">
        <h2 className="text-4xl font-bold">Partner With a Reliable Logistics Provider</h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          We’re committed to delivering speed, reliability, and premium service 
          for every shipment — no matter how time-sensitive or specialized.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-block px-10 py-4 bg-leonidesGold text-black font-semibold rounded-lg shadow hover:bg-yellow-400 transition"
        >
          Contact Us
        </a>
      </section>
    </main>
  );
}
