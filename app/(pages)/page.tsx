import { auth } from "@/auth";
import Navbar from "../../components/landing/Navbar";
import Hero from "../../components/landing/Hero";
import Features from "../../components/landing/Features";
import Pricing from "../../components/landing/Pricing";
import Testimonials from "../../components/landing/Testimonials";
import FAQs from "../../components/landing/FAQs";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Page = async () => {
  const session = await auth();
  return (
    <>
      <Navbar session={session} />
      <Hero isAuthenticated={!!session} />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQs />
      <CTA />
      <Footer />
    </>
  );
};

export default Page;
