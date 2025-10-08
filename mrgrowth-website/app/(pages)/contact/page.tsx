import ContactIntroSection from '@/app/components/sections/ContactIntroSection';
import ContactFormSection from '@/app/components/sections/ContactFormSection';
import ContactFaqSection from '@/app/components/sections/ContactFaqSection';
import ContactCtaSection from '@/app/components/sections/ContactCtaSection';

const ContactPage = () => {
  return (
    <>
      <ContactIntroSection />
      <ContactFormSection />
      <ContactFaqSection />
      <ContactCtaSection />
    </>
  );
};

export default ContactPage;