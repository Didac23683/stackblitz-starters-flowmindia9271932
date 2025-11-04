'use client';
import Head from 'next/head';
export default function Home() {
  return (
    <>
      <Head>
        <title>FlowMind IA</title>
        <meta
          name="description"
          content="Automatización inteligente para empresas con FlowMind IA"
        />
      </Head>

      <main className="bg-white text-gray-800 min-h-screen font-sans">
        {/* HERO */}
        <section className="bg-gradient-to-r from-blue-600 to-emerald-500 text-white text-center py-24 px-6">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in">
            FlowMind IA
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            Ayudo a pequeñas y medianas empresas a ahorrar tiempo y dinero
            automatizando sus procesos con inteligencia artificial, sin
            necesidad de programación ni grandes inversiones.
          </p>
          <a
            href="#contact"
            className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl shadow hover:scale-105 transition"
          >
            Solicita tu auditoría gratuita
          </a>
        </section>

        {/* SERVICIOS */}
        <section className="py-20 px-6 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 text-blue-700">
            Servicios
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl shadow hover:shadow-lg transition bg-gray-50">
              <h3 className="text-xl font-semibold mb-2 text-emerald-600">
                Auditoría de Automatización con IA
              </h3>
              <p>
                Analizo tus procesos actuales y detecto oportunidades para
                automatizar tareas con herramientas como ChatGPT, Zapier o Make.
              </p>
            </div>
            <div className="p-6 rounded-2xl shadow hover:shadow-lg transition bg-gray-50">
              <h3 className="text-xl font-semibold mb-2 text-emerald-600">
                Implementación de Flujos Automatizados
              </h3>
              <p>
                Configuro sistemas que trabajan por ti: correos, gestión de
                leads, respuestas automáticas o informes.
              </p>
            </div>
            <div className="p-6 rounded-2xl shadow hover:shadow-lg transition bg-gray-50">
              <h3 className="text-xl font-semibold mb-2 text-emerald-600">
                Asistentes Inteligentes Personalizados
              </h3>
              <p>
                Chatbots y asistentes adaptados a tu negocio que mejoran la
                atención y productividad.
              </p>
            </div>
            <div className="p-6 rounded-2xl shadow hover:shadow-lg transition bg-gray-50">
              <h3 className="text-xl font-semibold mb-2 text-emerald-600">
                Formación Exprés en IA
              </h3>
              <p>
                Enseño a tu equipo a usar herramientas de IA y automatización
                sin código.
              </p>
            </div>
          </div>
        </section>

        {/* PROCESO */}
        <section className="bg-blue-50 py-20 px-6">
          <h2 className="text-3xl font-bold text-center mb-10 text-blue-700">
            Cómo trabajamos
          </h2>
          <ol className="max-w-3xl mx-auto space-y-6 text-lg">
            <li>1️⃣ Analizamos tus procesos actuales.</li>
            <li>2️⃣ Diseñamos automatizaciones adaptadas a tu empresa.</li>
            <li>3️⃣ Implementamos todo con IA y herramientas no-code.</li>
            <li>4️⃣ Formamos a tu equipo para sacar el máximo provecho.</li>
          </ol>
        </section>

        {/* CONTACTO */}
        <section id="contact" className="py-20 px-6 bg-white">
          <h2 className="text-3xl font-bold text-center mb-10 text-blue-700">
            Contáctame
          </h2>
          <form
            action="https://formspree.io/f/mblpvwdn"
            method="POST"
            className="max-w-lg mx-auto bg-gray-50 p-8 rounded-2xl shadow-lg"
          >
            <label className="block mb-4">
              <span className="text-gray-700 font-medium">Tu correo:</span>
              <input
                type="email"
                name="email"
                required
                className="mt-1 p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </label>
            <label className="block mb-4">
              <span className="text-gray-700 font-medium">Tu mensaje:</span>
              <textarea
                name="message"
                rows="4"
                required
                className="mt-1 p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              ></textarea>
            </label>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-semibold py-3 rounded-lg hover:scale-105 transition"
            >
              Enviar mensaje
            </button>
          </form>
        </section>

        {/* FOOTER */}
        <footer className="text-center py-6 text-gray-500 bg-gray-100">
          <p>
            © {new Date().getFullYear()} FlowMind IA — Todos los derechos
            reservados.
          </p>
        </footer>
      </main>
    </>
  );
}
