"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Inicio",
          id: "/",
        },
        {
          name: "Capilaridad",
          id: "/servicios/humedad-capilaridad-bilbao",
        },
        {
          name: "Condensación",
          id: "/servicios/condensacion-viviendas-vizcaya",
        },
        {
          name: "Filtraciones",
          id: "/servicios/filtraciones-sotanos-barakaldo",
        },
        {
          name: "Blog",
          id: "/blog",
        },
        {
          name: "Contacto",
          id: "/contacto",
        },
      ]}
      button={{
        text: "Diagnóstico Gratuito",
        href: "/contacto",
      }}
      topBarButton={{
        text: "WhatsApp: 944 078 417",
        href: "https://wa.me/34944078417",
      }}
      logoSrc="http://img.b2bpic.net/free-vector/creative-thanks-giving-25-flat-icon-pack-such-as-sms-you-wind-thank-fall_1142-26675.jpg"
      logoAlt="Logo EuskalSec"
      brandName="EuskalSec"
    />
  </div>

  <div id="about-filtraciones" data-section="about-filtraciones">
      <TextAbout
      useInvertedBackground={false}
      tag="Expertos en Impermeabilización"
      title="Filtraciones Laterales en Sótanos de Barakaldo: Impermeabilización Garantizada"
      buttons={[
        {
          text: "Diagnóstico Gratuito",
          href: "/contacto",
        },
      ]}
      description="Las filtraciones laterales en sótanos y garajes de Barakaldo y alrededores son un problema común que puede dañar la estructura y los bienes. En EuskalSec, somos especialistas en la impermeabilización de muros de contención y soleras, aplicando resinas hidrófugas o pantallas de impermeabilización que evitan la entrada de agua de forma eficaz y duradera. Protege tu espacio subterráneo con nuestra garantía."
    />
  </div>

  <div id="faq-filtraciones" data-section="faq-filtraciones">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-f1",
          title: "¿Qué causa las filtraciones en sótanos?",
          content: "Generalmente, las filtraciones se producen por la presión del agua freática sobre los muros o soleras del sótano, o por deficiencias en la impermeabilización original.",
        },
        {
          id: "faq-f2",
          title: "¿Se pueden reparar las filtraciones sin obra?",
          content: "Aunque algunos casos requieren intervención exterior, a menudo podemos solucionar las filtraciones mediante inyección de resinas hidrófugas desde el interior, minimizando las molestias.",
        },
        {
          id: "faq-f3",
          title: "¿Cuánto tiempo tarda la impermeabilización?",
          content: "La duración depende de la complejidad y extensión de las filtraciones, pero nuestros equipos trabajan de forma eficiente para minimizar el tiempo de ejecución.",
        },
        {
          id: "faq-f4",
          title: "¿Qué tipo de garantía ofrecen?",
          content: "Ofrecemos garantía por escrito en todas nuestras impermeabilizaciones, asegurando la estanqueidad y durabilidad de la solución aplicada.",
        },
      ]}
      sideTitle="Preguntas Frecuentes sobre Filtraciones"
      sideDescription="Conoce todo sobre las filtraciones laterales en sótanos y las soluciones que ofrecemos."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Servicios",
          items: [
            {
              label: "Humedad por Capilaridad",
              href: "/servicios/humedad-capilaridad-bilbao",
            },
            {
              label: "Humedad por Condensación",
              href: "/servicios/condensacion-viviendas-vizcaya",
            },
            {
              label: "Filtraciones Laterales",
              href: "/servicios/filtraciones-sotanos-barakaldo",
            },
            {
              label: "Diagnóstico Gratuito",
              href: "/contacto",
            },
          ],
        },
        {
          title: "Empresa",
          items: [
            {
              label: "¿Por qué EuskalSec?",
              href: "#why-euskalsec",
            },
            {
              label: "Galería de Trabajos",
              href: "#gallery",
            },
            {
              label: "Testimonios",
              href: "#testimonials",
            },
            {
              label: "Blog",
              href: "/blog",
            },
          ],
        },
        {
          title: "Contacto",
          items: [
            {
              label: "C/ 22 de enero nº6 bajo, Barakaldo",
              href: "https://maps.app.goo.gl/YourGoogleMapsLink",
            },
            {
              label: "Teléfono: 944 078 417",
              href: "tel:+34944078417",
            },
            {
              label: "WhatsApp: 944 078 417",
              href: "https://wa.me/34944078417",
            },
            {
              label: "info@euskalsec.com",
              href: "mailto:info@euskalsec.com",
            },
          ],
        },
        {
          title: "Zonas donde trabajamos",
          items: [
            {
              label: "Bilbao",
              href: "/servicios/humedad-capilaridad-bilbao",
            },
            {
              label: "Barakaldo",
              href: "/servicios/filtraciones-sotanos-barakaldo",
            },
            {
              label: "Getxo",
              href: "#",
            },
            {
              label: "Sestao",
              href: "#",
            },
            {
              label: "Santurtzi",
              href: "#",
            },
            {
              label: "Vitoria-Gasteiz",
              href: "#",
            },
            {
              label: "San Sebastián",
              href: "#",
            },
          ],
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/creative-thanks-giving-25-flat-icon-pack-such-as-sms-you-wind-thank-fall_1142-26675.jpg"
      logoAlt="Logo EuskalSec"
      logoText="EuskalSec"
      copyrightText="© 2024 EuskalSec. Todos los derechos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
