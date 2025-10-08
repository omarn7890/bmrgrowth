"use client";
import { BMR_GROWTH_DATA } from '@/lib/constants';
import { Button } from '@/app/components/ui/Button';

const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg className="h-6 w-6 text-primary-blue" {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
);
const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg className="h-6 w-6 text-primary-blue" {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
);
const LocationIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg className="h-6 w-6 text-primary-blue" {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);

const ContactFormSection = () => {
  const { contactInfo, contactForm } = BMR_GROWTH_DATA.pages.contact;

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-dark-navy">Contact Information</h2>
            <p className="mt-3 text-lg text-gray">
              Have a question or want to work together? Reach out to us.
            </p>
            <div className="mt-8 space-y-6">
                <div className="flex items-start">
                    <MailIcon />
                    <a href={`mailto:${contactInfo.email}`} className="ml-4 text-base text-gray hover:text-primary-blue">{contactInfo.email}</a>
                </div>
                <div className="flex items-start">
                    <PhoneIcon />
                    <a href={`tel:${contactInfo.phone}`} className="ml-4 text-base text-gray hover:text-primary-blue">{contactInfo.phone}</a>
                </div>
                <div className="flex items-start">
                    <LocationIcon />
                    <p className="ml-4 text-base text-gray">{contactInfo.address}</p>
                </div>
            </div>
            <div className="mt-8 flex space-x-4">
                {contactInfo.social_media.map(social => (
                    <a key={social.platform} href={social.link} target="_blank" rel="noopener noreferrer" className="text-gray hover:text-primary-blue">
                        <span className="sr-only">{social.platform}</span>
                        {/* You would typically use icons here */}
                        <div className="h-6 w-6 border rounded-full flex items-center justify-center text-sm">{social.platform.charAt(0)}</div>
                    </a>
                ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-lg bg-light-gray p-8 shadow-lg">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
                {contactForm.fields.map((field) => (
                  <div key={field.name} className={field.type === 'textarea' || field.type === 'select' ? 'sm:col-span-2' : ''}>
                    <label htmlFor={field.name} className="block text-sm font-medium text-dark-navy">
                      {field.label} {field.required && <span className="text-primary-blue">*</span>}
                    </label>
                    <div className="mt-1">
                      {field.type === 'textarea' ? (
                        <textarea
                          id={field.name}
                          name={field.name}
                          rows={4}
                          className="block w-full rounded-md border-gray shadow-sm focus:border-primary-blue focus:ring-primary-blue sm:text-sm p-2"
                          required={field.required}
                        />
                      ) : field.type === 'select' ? (
                        <select
                          id={field.name}
                          name={field.name}
                          className="block w-full rounded-md border-gray shadow-sm focus:border-primary-blue focus:ring-primary-blue sm:text-sm p-2"
                          required={field.required}
                        >
                            {field.options?.map(option => <option key={option}>{option}</option>)}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          id={field.name}
                          className="block w-full rounded-md border-gray shadow-sm focus:border-primary-blue focus:ring-primary-blue sm:text-sm p-2"
                          required={field.required}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button type="submit" className="w-full">
                  {contactForm.submit_button.text}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;