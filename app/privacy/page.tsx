import type { Metadata } from 'next';
import { Nav } from '@/components/sections/layout/Nav';
import { Footer } from '@/components/sections/layout/Footer';

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description:
    'Cómo Sâdhak.Holistic usa y protege la información que compartís cuando nos escribís por WhatsApp, email o Instagram.',
  alternates: {
    canonical: '/privacy',
  },
};

const CONTACT_EMAIL = 'sadhak.holistic@gmail.com';

const linkClassName =
  'text-heading underline decoration-border-strong underline-offset-2 transition-colors duration-base ease-soft hover:text-accent';

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-surface-page">
          <div className="container-page py-15">
            <div className="prose-narrow mx-auto">
              <p className="eyebrow">Legal</p>
              <h1 className="mt-3 text-2xl leading-tight font-heading text-heading md:text-3xl">
                Política de Privacidad
              </h1>
              <p className="mt-3 text-sm text-faint">
                Última actualización: 20 de octubre de 2026
              </p>

              <p className="mt-8 text-md leading-relaxed text-body">
                En Sâdhak valoramos tu confianza y queremos ser transparentes
                sobre cómo manejamos tu información. Esta política explica de
                forma simple qué datos recolectamos, para qué los usamos y cómo
                los protegemos.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Qué información recolectamos
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Este sitio no tiene formularios ni te pide datos personales. Si
                querés contactarnos, lo hacés directamente por WhatsApp, email
                o Instagram a través de los enlaces de la página.
              </p>
              <p className="mt-4 text-md leading-relaxed text-body">
                Cuando nos escribís, recibimos la información que vos misma
                elegís compartir: tu nombre, tu número de teléfono o tu correo
                electrónico, y el contenido de tu mensaje. Usamos esta
                información únicamente para responder tu consulta sobre
                nuestras clases de yoga, meditación y bienestar integral. Ya
                sean clases en vivo, grabadas o individuales.
              </p>
              <p className="mt-4 text-md leading-relaxed text-body">
                No usamos cookies de seguimiento ni herramientas de análisis
                que identifiquen tu navegación de forma personal.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Cómo usamos tu información
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Tus datos de contacto se utilizan exclusivamente para:
              </p>
              <ul className="mt-4 flex flex-col gap-2 pl-5 text-md leading-relaxed text-body marker:text-accent">
                <li className="list-disc">
                  Responder tu consulta o solicitud sobre nuestros servicios
                </li>
                <li className="list-disc">
                  Coordinar detalles sobre las clases que te interesan
                </li>
              </ul>
              <p className="mt-4 text-md leading-relaxed text-body">
                Nunca vendemos, alquilamos ni compartimos tu información con
                terceros con fines comerciales o publicitarios.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Servicios de terceros
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Los enlaces de contacto te llevan a WhatsApp, a tu aplicación
                de correo o a Instagram. Tus mensajes viajan a través de esos
                servicios, que tienen sus propias políticas de privacidad. Este
                sitio no recibe ni almacena ninguna información en el camino, y
                nosotros no guardamos tus datos en bases de datos propias.
              </p>
              <p className="mt-4 text-md leading-relaxed text-body">
                Podés consultar cómo cada servicio procesa tus datos en sus
                políticas:{' '}
                <a
                  href="https://www.whatsapp.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  WhatsApp
                </a>
                ,{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  Google (Gmail)
                </a>{' '}
                e{' '}
                <a
                  href="https://privacycenter.instagram.com/policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  Instagram
                </a>
                .
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Cuánto tiempo conservamos tu información
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Tus mensajes quedan en nuestras conversaciones de WhatsApp,
                correo o Instagram solo el tiempo necesario para responderte y
                acompañarte en las clases. No mantenemos una base de datos de
                contactos ni utilizamos esta información para campañas de
                marketing sin tu consentimiento explícito.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Tus derechos
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Podés pedirnos en cualquier momento que eliminemos tu
                información y nuestras conversaciones, simplemente
                escribiéndonos a{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClassName}>
                  {CONTACT_EMAIL}
                </a>
                . Vamos a responder tu pedido a la brevedad.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Cambios a esta política
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Si en algún momento actualizamos esta política, vamos a reflejar
                los cambios en esta misma página con la fecha de la última
                actualización.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Contacto
              </h2>
              <p className="mt-4 mb-2 text-md leading-relaxed text-body">
                Si tenés cualquier duda sobre cómo manejamos tu información,
                escribinos a{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClassName}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
