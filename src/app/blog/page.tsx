"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';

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

  <div id="blog-list" data-section="blog-list">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Consejos y Artículos sobre Humedades"
      description="Mantente informado con nuestro blog, donde compartimos guías, causas y soluciones para los problemas de humedad en tu hogar."
      blogs={[
        {
          id: "blog-1",
          category: "Capilaridad",
          title: "¿Cómo saber si tienes humedad por capilaridad?",
          excerpt: "Descubre las señales clave para identificar la humedad por capilaridad en tus paredes y cómo EuskalSec puede ayudarte a diagnosticarla.",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-wall-texture-pattern_58702-14982.jpg",
          imageAlt: "Pared con manchas de humedad por capilaridad",
          authorName: "EuskalSec Equipo",
          authorAvatar: "http://img.b2bpic.net/free-vector/20-complete-common-version-flat-color-icon-presentation-vector-icons-illustration_1142-19406.jpg",
          date: "15 Julio 2024",
        },
        {
          id: "blog-2",
          category: "Sotános",
          title: "¿Por qué aparece humedad en sótanos?",
          excerpt: "Exploramos las causas más comunes de la humedad en sótanos y garajes, desde filtraciones hasta condensación, y cómo prevenirlas.",
          imageSrc: "http://img.b2bpic.net/free-photo/natural-disaster-landscape_23-2151902823.jpg",
          imageAlt: "Sótano húmedo con manchas de moho",
          authorName: "EuskalSec Equipo",
          authorAvatar: "http://img.b2bpic.net/free-photo/flat-lay-water-drop-with-message_23-2148485566.jpg",
          date: "10 Julio 2024",
        },
        {
          id: "blog-3",
          category: "Condensación",
          title: "Guía completa sobre la humedad por condensación",
          excerpt: "Aprende a identificar, prevenir y eliminar la condensación en tu vivienda para disfrutar de un aire más limpio y sano.",
          imageSrc: "http://img.b2bpic.net/free-photo/bokeh-effect-window-with-snow_23-2148715883.jpg",
          imageAlt: "Ventana con condensación y moho",
          authorName: "EuskalSec Equipo",
          authorAvatar: "http://img.b2bpic.net/free-photo/top-view-safety-measures-logos-with-copy-space_23-2148608802.jpg",
          date: "05 Julio 2024",
        },
        {
          id: "blog-4",
          category: "Filtraciones",
          title: "Causas y soluciones para filtraciones en viviendas",
          excerpt: "Desde goteras en tejados hasta filtraciones en muros, te explicamos cómo se originan y los mejores métodos para repararlas.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-construction-worker-doing-his-job_23-2149366655.jpg",
          imageAlt: "Mancha de agua en techo por filtración",
          authorName: "EuskalSec Equipo",
          authorAvatar: "http://img.b2bpic.net/free-vector/water-drop-logo_126523-869.jpg",
          date: "28 Junio 2024",
        },
        {
          id: "blog-5",
          category: "Salud",
          title: "Impacto de la humedad en la salud del hogar",
          excerpt: "Descubre cómo un ambiente húmedo puede afectar a tu salud y la de tu familia, y la importancia de un hogar seco.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-sitting-sofa-coffee-table-living-room_141793-123044.jpg",
          imageAlt: "Familia respirando aire fresco en un hogar saludable",
          authorName: "EuskalSec Equipo",
          authorAvatar: "http://img.b2bpic.net/free-vector/gradient-abstract-logo_52683-8657.jpg",
          date: "20 Junio 2024",
        },
      ]}
    />
  </div>

  <div id="contact-blog" data-section="contact-blog">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contacta con Expertos"
      title="¿Tienes un problema de humedad?"
      description="Si después de leer nuestro blog aún tienes dudas, contacta con nuestros especialistas para un asesoramiento personalizado y diagnóstico gratuito."
      imageSrc="http://img.b2bpic.net/free-photo/couple-home-enjoying-life_23-2149167740.jpg"
      imageAlt="Contacto para asesoramiento de humedad"
      mediaAnimation="opacity"
      mediaPosition="left"
      inputPlaceholder="Tu email"
      buttonText="Enviar Mensaje"
      termsText="Nos pondremos en contacto contigo lo antes posible."
      onSubmit={() => alert('Mensaje enviado!')}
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
