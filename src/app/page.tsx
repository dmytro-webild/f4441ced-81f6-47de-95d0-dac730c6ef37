"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="All Mobile Store"
      button={{
        text: "Call Now",
        href: "tel:+919898394988",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Your Ultimate Destination for Mobile Excellence"
      description="Discover the latest smartphones, accessories, and repair services at unbeatable prices. We bring the best of mobile technology to Chhatral, Gujarat."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
        {
          text: "Our Services",
          href: "#features",
        },
      ]}
      carouselItems={[
        {
          id: "hero-carousel-item-1",
          imageSrc: "http://img.b2bpic.net/free-photo/transport-vehicle-telephone-light-bulb-spectacle-camera-pink-background_23-2148084242.jpg",
          imageAlt: "A modern smartphone display",
        },
        {
          id: "hero-carousel-item-2",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-gym-composition-with-sport-elements_23-2147913642.jpg",
          imageAlt: "Various mobile accessories",
        },
        {
          id: "hero-carousel-item-3",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-call-center-onboarding-specialist-training-worker_482257-125802.jpg",
          imageAlt: "Customer service at mobile store",
        },
        {
          id: "hero-carousel-item-4",
          imageSrc: "http://img.b2bpic.net/free-photo/image-confident-professional-radiotrician-sitting-his-workplace_176532-8220.jpg",
          imageAlt: "Mobile phone repair process",
        },
        {
          id: "hero-carousel-item-5",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-using-smartphone-standing-showroom_23-2148101726.jpg",
          imageAlt: "Wide selection of new smartphones",
        },
        {
          id: "hero-carousel-item-6",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-using-smartphones_23-2149303404.jpg",
          imageAlt: "Customer making a purchase",
        },
      ]}
      autoPlay={true}
      autoPlayInterval={4000}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="About All Mobile Store"
      description={[
        "Located in the heart of Chhatral, Gujarat, All Mobile Store is your trusted partner for all things mobile. From the newest smartphone models to essential accessories and expert repair services, we pride ourselves on quality products and exceptional customer service.",
        "Our mission is to provide the best mobile shopping experience, offering a wide selection, competitive pricing, and knowledgeable staff to help you find exactly what you need. Visit us today and experience the difference!",
      ]}
      buttons={[
        {
          text: "Learn More",
          href: "#features",
        },
      ]}
      showBorder={false}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Latest Mobile Selection",
          description: "Stay ahead with the newest smartphone models from all major brands, available right here.",
          imageSrc: "http://img.b2bpic.net/free-photo/smartphones-with-shopping-bags-yellow-table_23-2147957624.jpg",
          imageAlt: "Latest smartphone models",
        },
        {
          title: "Expert Repair Services",
          description: "Get quick and reliable repairs for all mobile issues, from screen replacements to software fixes.",
          imageSrc: "http://img.b2bpic.net/free-photo/master-holds-smartphone-body-new-replacement-screen-tool-kit-repairment-white-table_346278-1203.jpg",
          imageAlt: "Mobile repair service",
        },
        {
          title: "Quality Accessories",
          description: "Protect and enhance your device with our wide range of high-quality cases, chargers, and more.",
          imageSrc: "http://img.b2bpic.net/free-photo/indian-man-customer-buyer-mobile-phone-store-making-selfie-by-smartphone-monopod-stick-south-asian-peoples-technologies-concept-cellphone-shop_627829-1275.jpg",
          imageAlt: "Quality mobile accessories",
        },
      ]}
      title="Why Choose All Mobile Store?"
      description="Experience unparalleled service and a vast selection of mobile products designed to meet your every need."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "product-1",
          brand: "BrandX",
          name: "ProMax 5G",
          price: "₹49,999",
          rating: 5,
          reviewCount: "250+",
          imageSrc: "http://img.b2bpic.net/free-photo/new-cell-phone-white-background_58702-5141.jpg",
          imageAlt: "ProMax 5G Smartphone",
        },
        {
          id: "product-2",
          brand: "AudioTech",
          name: "SoundPods Pro",
          price: "₹4,999",
          rating: 4,
          reviewCount: "180+",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiling-woman-holding-headphones-head_23-2148397131.jpg",
          imageAlt: "Wireless Earbuds",
        },
        {
          id: "product-3",
          brand: "Guardians",
          name: "Armor Case Elite",
          price: "₹999",
          rating: 5,
          reviewCount: "300+",
          imageSrc: "http://img.b2bpic.net/free-photo/destruction-smartphone-scene_23-2151500123.jpg",
          imageAlt: "Rugged Phone Case",
        },
        {
          id: "product-4",
          brand: "PowerUp",
          name: "UltraCharge 20000mAh",
          price: "₹1,999",
          rating: 4,
          reviewCount: "120+",
          imageSrc: "http://img.b2bpic.net/free-photo/smartphone-is-charged-from-small-white-power-bank-via-cord_169016-15461.jpg",
          imageAlt: "Portable Power Bank",
        },
        {
          id: "product-5",
          brand: "HealthSense",
          name: "SmartBand Max",
          price: "₹2,499",
          rating: 4,
          reviewCount: "90+",
          imageSrc: "http://img.b2bpic.net/free-photo/arabic-woman-teaching-senior-man-use-smartwatch-with-smartphone_23-2149356618.jpg",
          imageAlt: "Smartwatch",
        },
        {
          id: "product-6",
          brand: "ViewTab",
          name: "TabPro 10.1",
          price: "₹15,999",
          rating: 5,
          reviewCount: "70+",
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-word-business-top-digital-tablet-against-blue-background_23-2148041847.jpg",
          imageAlt: "Android Tablet",
        },
      ]}
      title="Our Featured Products"
      description="Explore our handpicked selection of top-rated smartphones and essential accessories."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "metric-1",
          value: "5000+",
          title: "Satisfied Customers",
          description: "Our growing family of happy customers speaks volumes about our service.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-excited-young-woman-showing-thumbs-up-having-fun_1262-14331.jpg",
          imageAlt: "Satisfied customer",
        },
        {
          id: "metric-2",
          value: "5+",
          title: "Years in Service",
          description: "Trusted mobile solutions provider in Chhatral for over half a decade.",
          imageSrc: "http://img.b2bpic.net/free-vector/colorful-modern-timeline-infographic-template_23-2148275934.jpg",
          imageAlt: "Years in service",
        },
        {
          id: "metric-3",
          value: "10000+",
          title: "Products Sold",
          description: "A testament to our wide selection and competitive pricing.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-owner-scanning-stock-from-storehouse-shelves-working-with-scanner-inventory-check-logistics-supplies-female-employee-using-tablet-scan-bar-code-merchandise-handheld-shot_482257-62660.jpg",
          imageAlt: "Products sold",
        },
      ]}
      title="Our Achievements"
      description="Proudly serving our community with dedication and excellence."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "testimonial-1",
          name: "Priya Sharma",
          handle: "@PriyaS_Tech",
          testimonial: "Amazing service and a fantastic range of products! Got my new phone and accessories, and couldn't be happier. Highly recommend All Mobile Store.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-with-glasses-smiling_23-2148053687.jpg",
          imageAlt: "Priya Sharma",
        },
        {
          id: "testimonial-2",
          name: "Rahul Mehta",
          handle: "@RahulM_Gadgets",
          testimonial: "The staff here are incredibly knowledgeable and helpful. They guided me through my options for mobile repair with great professionalism.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-with-love-his-girlfriend_23-2148435798.jpg",
          imageAlt: "Rahul Mehta",
        },
        {
          id: "testimonial-3",
          name: "Anjali Patel",
          handle: "@AnjaliP_Reviews",
          testimonial: "Best place in Chhatral for mobile accessories! Found the perfect case and screen protector for my phone. Great prices too.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-caucasian-girl-with-casual-hairstyle-posing-with-smile-outdoor-photo-attractive-dark-haired-lady-laughing-nature_197531-8766.jpg",
          imageAlt: "Anjali Patel",
        },
        {
          id: "testimonial-4",
          name: "Vijay Singh",
          handle: "@VijayS_Local",
          testimonial: "Quick and efficient service for my phone battery replacement. It feels like new again! Will definitely come back for future needs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/collage-customer-experience-concept_23-2149367138.jpg",
          imageAlt: "Vijay Singh",
        },
        {
          id: "testimonial-5",
          name: "Neha Gupta",
          handle: "@NehaG_Mobile",
          testimonial: "I love my new earbuds from All Mobile Store. The sound quality is superb, and the team made the purchase experience very smooth.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/delighted-pleased-woman-listens-audio-electronic-headphones-feels-good-online-communication-has-time-listening-favourite-music_273609-25645.jpg",
          imageAlt: "Neha Gupta",
        },
      ]}
      showRating={true}
      title="What Our Customers Say"
      description="Hear from our happy clients who experienced the All Mobile Store difference."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "What payment methods do you accept?",
          content: "We accept cash, major credit/debit cards, and popular digital payment apps for your convenience.",
        },
        {
          id: "faq-2",
          title: "Do you offer warranty on repairs?",
          content: "Yes, all our repairs come with a standard warranty period. Please ask our staff for details specific to your service.",
        },
        {
          id: "faq-3",
          title: "Can I pre-order new phone models?",
          content: "Absolutely! Contact our store to inquire about pre-orders for upcoming smartphone releases.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-man-listening-music-headphones-using-smartphone-outdoor-hipster-portrait_1296-728.jpg"
      imageAlt="Customer service agent helping a client"
      mediaAnimation="slide-up"
      mediaPosition="right"
      title="Frequently Asked Questions"
      description="Find quick answers to your most common questions about our products and services."
      tag="Support"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Get in Touch"
      description="Have questions or need assistance? Visit our store, call us, or send us a message below. We're here to help!"
      inputPlaceholder="Your Email"
      buttonText="Send Message"
      termsText="By sending a message, you agree to our privacy policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Products",
              href: "#products",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "About Us",
              href: "#about",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
        {
          title: "Store Info",
          items: [
            {
              label: "H-12D, Banshidhar Complex, Plot No, Mehsana Highway, Opp. AVOCAB WIRE CABLE, GIDC Chhatral, Ahmedabad, Gujarat 382729",
              href: "https://www.google.com/maps/search/Sahyog+Mobile+Chhatral",
            },
            {
              label: "Open: 10 AM - 10 PM Daily",
              href: "#",
            },
            {
              label: "Call: +91 9898394988",
              href: "tel:+919898394988",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 All Mobile Store. All rights reserved."
      bottomRightText="Built with ❤️ in Chhatral, Gujarat."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
