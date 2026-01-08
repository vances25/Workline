import styles from "./page.module.css";
import Header from "@/componets/Header/Header"
import Hero from "@/componets/Hero/Hero";
import Services from "@/componets/Services/Services";
import WhyChoose from "@/componets/WhyChoose/WhyChoose";
import Booking from "@/componets/Booking/Booking";
import Pricing from "@/componets/Pricing/Pricing";
import Footer from "@/componets/Footer/Footer";

export default function Home() {
  return (
    <>
    <Header />
    <Hero />
    <Services />
    <WhyChoose />
    <Pricing />
    <Booking />
    <Footer />
    </>
  );
}
