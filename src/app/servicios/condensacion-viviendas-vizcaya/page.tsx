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

  <div id="about-condensacion" data-section="about-condensacion">
      <TextAbout
      useInvertedBackground={false}
      tag="Soluciones de Ventilación"
      title="Condensación en Viviendas de Vizcaya: Aire Sano y Libre de Moho"
      buttons={[
        {
          text: "Diagnóstico Gratuito",
          href: "/contacto",
        },
      ]}
      description="La condensación es un problema de salud y confort que afecta a muchas viviendas en Vizcaya, manifestándose en moho, malos olores y ventanas empañadas. En EuskalSec, implementamos sistemas de ventilación mecánica controlada que renuevan el aire interior, eliminando el exceso de humedad y previniendo la aparición de hongos y ácaros. Disfruta de un ambiente limpio y respirable."
    />
  </div>

  <div id="faq-condensacion" data-section="faq-condensacion">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-co1",
          title: "¿Por qué aparece condensación en mi casa?",
          content: "Se debe a un exceso de humedad ambiental en el interior y una ventilación insuficiente, que choca con superficies frías como ventanas y paredes exteriores.",
        },
        {
          id: "faq-co2",
          title: "¿Qué problemas de salud causa la condensación?",
          content: "El moho y los ácaros producidos por la condensación pueden provocar o agravar problemas respiratorios, alergias y otras afecciones en adultos y niños.",
        },
        {
          id: "faq-co3",
          title: "¿Cómo se elimina la condensación?",
          content: "En EuskalSec instalamos sistemas de ventilación forzada que renuevan el aire de forma constante, controlando los niveles de humedad y eliminando el moho.",
        },
        {
          id: "faq-co4",
          title: "¿Es ruidoso el sistema de ventilación?",
          content: "Nuestros sistemas son muy silenciosos y de bajo consumo, diseñados para no interferir en el confort diario de tu hogar.",
        },
      ]}
      sideTitle="Preguntas Frecuentes sobre Condensación"
      sideDescription="Resuelve tus dudas sobre los problemas de condensación y cómo EuskalSec puede ayudarte a resolverlos."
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
