import type { Metadata } from 'next';
import { Nav } from '@/components/sections/layout/Nav';
import { Footer } from '@/components/sections/layout/Footer';

export const metadata: Metadata = {
  title: 'Política de Privacidad — Sâdhak.Holistic',
  description:
    'Cómo Sâdhak.Holistic recolecta, usa y protege la información que compartís a través del formulario de contacto.',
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
                Última actualización: 9 de julio de 2026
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
                A través de nuestro formulario de contacto, solo te pedimos tu
                nombre y tu correo electrónico. Usamos esta información
                únicamente para responder tu consulta sobre nuestras clases de
                yoga, meditación y bienestar integral. Ya sean clases en vivo,
                grabadas o individuales.
              </p>
              <p className="mt-4 text-md leading-relaxed text-body">
                No recolectamos ningún otro dato personal a través de este
                sitio. No usamos cookies de seguimiento ni herramientas de
                análisis que identifiquen tu navegación de forma personal.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Cómo usamos tu información
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Tu nombre y correo se utilizan exclusivamente para:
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
                Cómo se envía tu información
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Cuando envías el formulario de contacto, tu nombre y correo se
                envían de forma segura a través de Resend, un servicio de envío
                de correo electrónico que utilizamos para recibir tu mensaje.
                Resend actúa únicamente como intermediario técnico para que tu
                consulta nos llegue, no almacenamos tu información en bases de
                datos propias ni la usamos para ningún otro fin.
              </p>
              <p className="mt-4 text-md leading-relaxed text-body">
                Podés consultar la política de privacidad de Resend en{' '}
                <a
                  href="https://resend.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  resend.com/legal/privacy-policy
                </a>{' '}
                para más información sobre cómo procesan los datos que
                transmiten en nuestro nombre.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Cuánto tiempo conservamos tu información
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Conservamos tu nombre y correo solo el tiempo necesario para
                responder tu consulta. No mantenemos una base de datos de
                contactos ni utilizamos esta información para campañas de email
                marketing sin tu consentimiento explícito.
              </p>

              <h2 className="mt-10 text-xl leading-tight font-heading text-heading">
                Tus derechos
              </h2>
              <p className="mt-4 text-md leading-relaxed text-body">
                Puedes pedirnos en cualquier momento que eliminemos tu
                información de nuestros registros de correo, simplemente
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
