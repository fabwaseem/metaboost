import { auth } from "@/auth";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Testimonials from "@/components/landing/Testimonials";
import FAQs from "@/components/landing/FAQs";
  import CTA from "@/components/landing/CTA";

const Page = async () => {
  const session = await auth();
  return (
    <>
      <Hero isAuthenticated={!!session} />
      <Features />
      <Testimonials />
      <FAQs />
      <CTA />
    </>
  );
};

export default Page;
