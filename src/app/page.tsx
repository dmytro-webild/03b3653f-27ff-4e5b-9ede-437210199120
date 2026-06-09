"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Building, Droplet, Droplets, FileText, Users } from "lucide-react";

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

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      title="Solucionamos tu problema de humedad de forma definitiva y con garantía por escrito"
      description="Expertos en tratamientos antihumedad en Barakaldo, Vizcaya y todo el País Vasco. Eliminamos condensación, capilaridad y filtraciones laterales para proteger tu hogar."
      testimonials={[
        {
          name: "María G.",
          handle: "Bilbao",
          testimonial: "Nos solucionaron la humedad por capilaridad en el sótano en 2 días. ¡Servicio impecable!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-concept-portrait-handsome-serious-business-man-suit-looking-work-laptop-white-background_1258-103931.jpg",
          imageAlt: "Avatar de María G.",
        },
        {
          name: "Javier L.",
          handle: "Getxo",
          testimonial: "La condensación era un problema grave. EuskalSec lo eliminó por completo. Muy profesionales.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-beautiful-blonde-woman-wearing-white-shirt-standing-co-working-space-leaning-desk-posing_74855-9949.jpg",
          imageAlt: "Avatar de Javier L.",
        },
        {
          name: "Ane R.",
          handle: "Barakaldo",
          testimonial: "Teníamos filtraciones en el garaje. EuskalSec ofreció una solución duradera con garantía. ¡Recomendados!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-flattered-senior-man-suit-clap-hands-looking-excited_176420-31699.jpg",
          imageAlt: "Avatar de Ane R.",
        },
        {
          name: "Carlos M.",
          handle: "Santurtzi",
          testimonial: "Excelente trato y resultados. Adiós a la humedad, mi vivienda ahora es mucho más sana.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-female-office-workers-thumbing-up-smiling-two-cheerful-professional-businesswomen-standing-together-posing-meeting-room-teamwork-business-success-cooperation-concept_74855-7378.jpg",
          imageAlt: "Avatar de Carlos M.",
        },
        {
          name: "Laura S.",
          handle: "Portugalete",
          testimonial: "Rápidos, eficientes y con un diagnóstico muy acertado. La garantía es un plus de tranquilidad.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-image-happy-good-looking-elegant-fifty-year-old-woman-wearing-warm-cozy-jumper-pearl-earrings-short-stylish-hairdo-being-good-mood-sitting-living-room_343059-4334.jpg",
          imageAlt: "Avatar de Laura S.",
        },
        {
          name: "Mikel A.",
          handle: "Sestao",
          testimonial: "Finalmente un equipo que entiende de humedades. El tratamiento de capilaridad fue efectivo y sin grandes obras.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/customer-experience-creative-collage_23-2149371196.jpg",
          imageAlt: "Avatar de Mikel A.",
        },
      ]}
      buttons={[
        {
          text: "Diagnóstico Gratuito",
          href: "/contacto",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/man-clapping-hands-isolated-studio_1303-30130.jpg",
          alt: "Avatar de cliente 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-caucasian-woman-smiling-confident-looking-side-street_839833-24417.jpg",
          alt: "Avatar de cliente 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/shocked-amazed-handsome-bearded-man-pointing-fingers-up-showing-advertisement_176420-31714.jpg",
          alt: "Avatar de cliente 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-blonde-woman-wearing-casual-shirt-standing-isolated-white-background-with-happy-cool-smile-face-lucky-person_839833-25329.jpg",
          alt: "Avatar de cliente 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businessman-face-portrait-wearing-suit_53876-148135.jpg",
          alt: "Avatar de cliente 5",
        },
      ]}
      avatarText="+100 clientes satisfechos"
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-roommates-laying-floor_23-2149395657.jpg"
      imageAlt="Interior de vivienda libre de humedad"
      mediaAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Diagnóstico Rápido",
          icon: Droplet,
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/water-droplet-with-no-sign_78370-7495.jpg",
          alt: "Símbolo de gota de agua",
        },
        {
          type: "text-icon",
          text: "Garantía por Escrito",
          icon: FileText,
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/icons-with-different-weather-conditions_1308-83645.jpg",
          alt: "Iconos de clima con nubes y lluvia",
        },
        {
          type: "text-icon",
          text: "Técnicos Especializados",
          icon: Users,
        },
      ]}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Garantía escrita",
        "Sin grandes obras",
        "Diagnóstico gratuito",
        "Técnicos especializados",
        "Resultado definitivo",
        "Atención personalizada",
        "Experiencia local",
      ]}
      title="Nuestras Credenciales"
      description="Garantía de calidad y confianza en cada trabajo."
      speed={30}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Droplet,
          title: "Humedad por Capilaridad",
          description: "Detenemos el ascenso del agua desde el subsuelo con sistemas de electroósmosis inalámbrica o barreras químicas.",
        },
        {
          icon: Droplets,
          title: "Humedad por Condensación",
          description: "Eliminamos el exceso de humedad ambiental en viviendas, mejorando la calidad del aire y evitando moho y malos olores.",
        },
        {
          icon: Building,
          title: "Filtraciones Laterales",
          description: "Impermeabilizamos muros de contención y sótanos, impidiendo la entrada de agua desde el exterior de forma definitiva.",
        },
      ]}
      title="Nuestros Servicios Antihumedad"
      description="Soluciones efectivas para cualquier tipo de humedad en tu vivienda o local en Vizcaya y País Vasco. Contamos con técnicas innovadoras y un equipo especializado."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="EuskalSec en Cifras: Tu Confianza Garantizada"
      tag="Nuestra Experiencia Nos Avala"
      metrics={[
        {
          id: "m1",
          value: "1500+",
          description: "Viviendas y locales tratados",
        },
        {
          id: "m2",
          value: "20+",
          description: "Años de experiencia en el sector",
        },
        {
          id: "m3",
          value: "100%",
          description: "Garantía por escrito en todos los trabajos",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "galeria-1",
          name: "Muro con Capilaridad",
          price: "Solución",
          imageSrc: "http://img.b2bpic.net/free-photo/cement-wall-texture_23-2148179833.jpg",
          imageAlt: "Muro antes y después de tratamiento de capilaridad",
        },
        {
          id: "galeria-2",
          name: "Ventana con Condensación",
          price: "Solución",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-little-boy-with-face-mask-looking-through-window_23-2148806371.jpg",
          imageAlt: "Ventana antes y después de tratamiento de condensación",
        },
        {
          id: "galeria-3",
          name: "Sótano con Filtraciones",
          price: "Solución",
          imageSrc: "http://img.b2bpic.net/free-photo/blue-paint-drops-with-blue-background_23-2148263655.jpg",
          imageAlt: "Sótano antes y después de impermeabilización",
        },
        {
          id: "galeria-4",
          name: "Pared con Moho",
          price: "Solución",
          imageSrc: "http://img.b2bpic.net/free-photo/painting-wall-black-color_93675-130497.jpg",
          imageAlt: "Pared con moho antes y después de tratamiento",
        },
        {
          id: "galeria-5",
          name: "Suelo Húmedo",
          price: "Solución",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-view-cement-concrete-floor-with-dry-leaves_23-2148209821.jpg",
          imageAlt: "Suelo húmedo antes y después de tratamiento",
        },
        {
          id: "galeria-6",
          name: "Techo con Goteras",
          price: "Solución",
          imageSrc: "http://img.b2bpic.net/free-photo/old-rusty-metallic-surface_23-2148846057.jpg",
          imageAlt: "Techo con goteras antes y después de reparación",
        },
      ]}
      title="Galería de Trabajos Realizados"
      description="Descubre el antes y el después de nuestros tratamientos antihumedad. Soluciones visibles y definitivas."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t-1",
          title: "Humedad por Capilaridad Resuelta",
          quote: "EuskalSec actuó con rapidez y profesionalidad. La humedad por capilaridad en nuestro sótano de Bilbao ha desaparecido por completo. ¡Un alivio!",
          name: "Sara G.",
          role: "Bilbao",
          imageSrc: "http://img.b2bpic.net/free-photo/serious-young-business-man-looking-camera_1262-18625.jpg",
          imageAlt: "Foto de Sara G.",
        },
        {
          id: "t-2",
          title: "Adiós a la Condensación",
          quote: "La condensación en mi vivienda de Barakaldo era insoportable. Gracias a EuskalSec, el aire es limpio y ya no hay moho. Muy contenta con el servicio.",
          name: "Roberto M.",
          role: "Barakaldo",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
          imageAlt: "Foto de Roberto M.",
        },
        {
          id: "t-3",
          title: "Solución a Filtraciones en Garaje",
          quote: "Las filtraciones en el garaje de Getxo eran un dolor de cabeza. EuskalSec nos dio una solución duradera y su garantía nos dio mucha tranquilidad.",
          name: "Elena R.",
          role: "Getxo",
          imageAlt: "Foto de Elena R.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-elegant-man-smiling_23-2148332976.jpg",
        },
        {
          id: "t-4",
          title: "Profesionales y Eficaces",
          quote: "Desde Santurtzi, solo puedo decir que son los mejores. Diagnóstico gratuito, rápido y un tratamiento para la capilaridad que funcionó a la perfección. Gran equipo.",
          name: "Pablo V.",
          role: "Santurtzi",
          imageAlt: "Foto de Pablo V.",
          imageSrc: "http://img.b2bpic.net/free-photo/funny-overjoyed-attractive-female-laughs-joyfully-being-high-spirit-as-spends-spare-time-company-best-friends-have-fun-together_273609-3591.jpg",
        },
        {
          id: "t-5",
          title: "Calidad del Aire Mejorada",
          quote: "La humedad ambiental de mi casa en Sestao era muy alta. EuskalSec instaló un sistema que ha transformado el ambiente. Respiro mucho mejor.",
          name: "Izaro L.",
          role: "Sestao",
          imageAlt: "Foto de Izaro L.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-isolated-showing-facial-emotions_1303-20271.jpg",
        },
      ]}
      title="La Voz de Nuestros Clientes Satisfechos"
      description="Opiniones reales de quienes han confiado en EuskalSec para resolver sus problemas de humedad de forma definitiva."
    />
  </div>

  <div id="contact-home" data-section="contact-home">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Diagnóstico IA"
      title="Diagnóstico Rápido de Humedad"
      description="Responde 3 preguntas y nuestra IA te indicará qué tipo de humedad tienes y generará una solicitud de visita gratuita sin compromiso."
      imageSrc="http://img.b2bpic.net/free-photo/woman-playing-sudoku-game_23-2149072688.jpg"
      imageAlt="Formulario de diagnóstico de humedad con IA"
      mediaAnimation="opacity"
      mediaPosition="right"
      inputPlaceholder="Tu nombre y teléfono"
      buttonText="Enviar Solicitud"
      termsText="Al enviar, aceptas nuestra política de privacidad. Te contactaremos para el diagnóstico gratuito."
      onSubmit={() => alert('Solicitud enviada!')}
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
