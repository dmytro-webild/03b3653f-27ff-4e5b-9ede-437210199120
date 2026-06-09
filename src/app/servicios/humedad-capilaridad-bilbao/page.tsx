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

  <div id="about-capilaridad" data-section="about-capilaridad">
      <TextAbout
      useInvertedBackground={false}
      tag="Tratamientos Avanzados"
      title="Humedad por Capilaridad en Bilbao y Vizcaya: Soluciones Definitivas"
      buttons={[
        {
          text: "Diagnóstico Gratuito",
          href: "/contacto",
        },
      ]}
      description="La humedad por capilaridad es uno de los problemas más comunes en edificios antiguos, donde el agua del subsuelo asciende por los muros. En EuskalSec, ofrecemos tratamientos avanzados con electroósmosis inalámbrica y barreras químicas para detener este fenómeno en su origen, garantizando un ambiente seco y saludable en tu vivienda de Bilbao, Barakaldo, Getxo y toda Vizcaya."
    />
  </div>

  <div id="faq-capilaridad" data-section="faq-capilaridad">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-c1",
          title: "¿Cómo sé si tengo humedad por capilaridad?",
          content: "Se manifiesta con manchas de salitre, desconchados en la pintura de la parte baja de las paredes, y un olor a humedad persistente. Afecta especialmente a plantas bajas y sótanos.",
        },
        {
          id: "faq-c2",
          title: "¿Cuánto dura un tratamiento de capilaridad?",
          content: "Nuestros tratamientos son definitivos. Una vez aplicado, el sistema de electroósmosis o la barrera química impide permanentemente el ascenso capilar del agua.",
        },
        {
          id: "faq-c3",
          title: "¿Es necesario hacer grandes obras?",
          content: "No, en la mayoría de los casos utilizamos técnicas no invasivas, como la electroósmosis inalámbrica, que no requiere obras ni picados, o inyecciones que minimizan las molestias.",
        },
        {
          id: "faq-c4",
          title: "¿Tienen garantía por escrito?",
          content: "Sí, todos nuestros tratamientos de humedad por capilaridad incluyen una garantía por escrito que certifica la eficacia y durabilidad de la solución aplicada.",
        },
      ]}
      sideTitle="Preguntas Frecuentes sobre Capilaridad"
      sideDescription="Consulta las dudas más comunes sobre la humedad por capilaridad y sus tratamientos."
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
