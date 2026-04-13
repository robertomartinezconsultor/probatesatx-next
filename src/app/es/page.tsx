import type { Metadata } from "next";
import CTABanner from "@/components/sections/CTABanner";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Abogado de Sucesion Testamentaria en San Antonio, TX | ProbatesATX",
  description:
    "Abogado de sucesion testamentaria asequible en San Antonio. Tarifas fijas desde $2,500. Muniment of Title, administracion independiente, testamentos y planificacion patrimonial. Servicio bilingue. Consulta gratis.",
  openGraph: {
    title: "ProbatesATX | Abogado de Sucesion Testamentaria en San Antonio",
    description:
      "Sucesion testamentaria simple y asequible en San Antonio, TX. Tarifas fijas, sin sorpresas. Consulta gratis.",
    url: "/es",
    locale: "es_US",
  },
  alternates: {
    languages: {
      en: "/",
      es: "/es",
    },
  },
};

const services = [
  {
    title: "Muniment of Title",
    price: "Desde $2,500",
    desc: "La forma mas rapida de transferir propiedad cuando hay un testamento valido y no hay deudas pendientes.",
    href: "/contact",
  },
  {
    title: "Administracion Independiente",
    price: "Desde $3,500",
    desc: "Administracion completa del patrimonio para herencias que necesitan gestion continua.",
    href: "/contact",
  },
  {
    title: "Declaracion Jurada de Herencia Pequena",
    price: "Desde $1,500",
    desc: "Para patrimonios valorados en menos de $75,000 (excluyendo hogar familiar y bienes exentos).",
    href: "/contact",
  },
  {
    title: "Plan de Patrimonio Completo",
    price: "$1,200",
    desc: "Testamento, poder notarial, directivas medicas y mas. Todo lo que su familia necesita.",
    href: "/contact",
  },
];

export default function SpanishHomePage() {
  return (
    <>
      <SchemaMarkup
        type="breadcrumb"
        data={{
          items: [
            { name: "Home", url: "https://probatesatx.com/" },
            { name: "En Espanol", url: "https://probatesatx.com/es" },
          ],
        }}
      />

      {/* Hero */}
      <section className="bg-[#0a2540] py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-4">
            Abogado de Sucesion Testamentaria
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white font-[family-name:var(--font-display)] leading-tight">
            Sucesion Testamentaria Simple en San Antonio
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/75 font-[family-name:var(--font-body)] max-w-2xl mx-auto leading-relaxed">
            Tarifas fijas. Sin sorpresas. Sin cobros por hora. Ayudamos a las
            familias de San Antonio a navegar el proceso de sucesion
            testamentaria con honestidad y transparencia.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" href="/contact">
              Consulta Gratis
            </Button>
            <Button variant="outline-light" size="lg" href="tel:+12105550123">
              Llamar (210) 555-0123
            </Button>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Por que ProbatesATX
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              La Diferencia ProbatesATX
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Tarifas Fijas",
                desc: "Sepa exactamente cuanto pagara antes de empezar. Sin cobros por hora, sin cargos ocultos.",
              },
              {
                title: "Solo No Contestadas",
                desc: "Nos enfocamos exclusivamente en sucesiones no contestadas, lo que significa tiempos mas rapidos y costos mas bajos.",
              },
              {
                title: "De San Antonio",
                desc: "Nacidos y criados en SA. Conocemos los tribunales locales, los jueces y la comunidad.",
              },
              {
                title: "100% Bilingue",
                desc: "Hablamos espanol e ingles. Nos aseguramos de que cada cliente entienda completamente el proceso.",
              },
            ].map((v) => (
              <div key={v.title} className="text-center">
                <h3 className="text-base font-semibold text-[#0a2540] font-[family-name:var(--font-display)] mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-[family-name:var(--font-body)]">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-24 bg-[#fafafa]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Nuestros Servicios
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Servicios de Sucesion y Planificacion
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => (
              <div
                key={svc.title}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:border-[#c9a84c] transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)]">
                    {svc.title}
                  </h3>
                  <span className="text-[#c9a84c] font-bold shrink-0 ml-4">
                    {svc.price}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed font-[family-name:var(--font-body)]">
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" href="/pricing">
              Ver Todos los Precios
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-24 bg-[#0a2540]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Como Funciona
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-display)]">
              Tres Pasos Simples
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Consulta Gratis",
                desc: "Cuentenos su situacion. Revisaremos su caso, explicaremos sus opciones y le daremos un precio fijo claro.",
              },
              {
                step: "2",
                title: "Nosotros Nos Encargamos",
                desc: "Desde los documentos del tribunal hasta la preparacion de papeles, manejamos todo el proceso de sucesion.",
              },
              {
                step: "3",
                title: "Caso Cerrado",
                desc: "Una vez que el tribunal aprueba, los bienes se transfieren a los herederos. La mayoria de los casos se cierran en 3-6 meses.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full border-2 border-[#c9a84c] flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-[#c9a84c]">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-display)] mb-2">
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed font-[family-name:var(--font-body)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Contactenos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Consulta Gratis
            </h2>
            <p className="mt-4 text-gray-600 font-[family-name:var(--font-body)]">
              Complete el formulario y nos comunicaremos con usted en 24 horas.
            </p>
          </div>

          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            className="space-y-6"
          >
            <input
              type="hidden"
              name="access_key"
              value="YOUR_WEB3FORMS_KEY"
            />
            <input
              type="hidden"
              name="subject"
              value="Nuevo Contacto ProbatesATX (Espanol)"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="nombre"
                  className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
                >
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition"
                  placeholder="Su nombre completo"
                />
              </div>
              <div>
                <label
                  htmlFor="telefono"
                  className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
                >
                  Telefono *
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="phone"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition"
                  placeholder="(210) 555-0000"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="correo"
                className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
              >
                Correo Electronico *
              </label>
              <input
                type="email"
                id="correo"
                name="email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div>
              <label
                htmlFor="mensaje"
                className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
              >
                Describa su Situacion
              </label>
              <textarea
                id="mensaje"
                name="message"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition resize-none"
                placeholder="Cuentenos brevemente sobre su situacion..."
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="consentimiento"
                name="consent"
                required
                className="mt-1 h-4 w-4 rounded border-gray-300 text-[#c9a84c] focus:ring-[#c9a84c]"
              />
              <label
                htmlFor="consentimiento"
                className="text-xs text-gray-500 font-[family-name:var(--font-body)] leading-relaxed"
              >
                Doy mi consentimiento para que ProbatesATX me contacte sobre mi
                consulta. Entiendo que enviar este formulario no crea una
                relacion abogado-cliente.
              </label>
            </div>

            <div className="text-center">
              <Button variant="primary" size="lg">
                Enviar Mensaje
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0a2540] py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-display)]">
            Listo para Empezar? Su Primera Consulta es Gratis.
          </h2>
          <p className="mt-4 text-lg text-white/75 font-[family-name:var(--font-body)] leading-relaxed">
            Hable con un abogado de sucesion testamentaria en San Antonio hoy.
            Sin obligacion, sin presion -- solo respuestas honestas sobre sus
            opciones.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" href="/contact">
              Programar Consulta Gratis
            </Button>
            <Button variant="outline-light" size="lg" href="tel:+12105550123">
              Llamar (210) 555-0123
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
