import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy | Contemporary Software Solutions',
  description:
    'How Contemporary Software Solutions collects, uses and protects your personal information under applicable Indian law, including the Digital Personal Data Protection Act, 2023.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy policy"
      updated="15 December 2026"
      intro={`${site.name} ("we", "us", "our") is a digital studio based in Bhopal, Madhya Pradesh, India. This privacy policy explains how we collect, use, store and protect personal information when you visit this website, contact us or use our services.`}
      sections={[
        {
          heading: '1. Information we collect',
          paragraphs: [
            'We only collect the information we genuinely need to respond to you and deliver our services.',
          ],
          bullets: [
            'Details you share voluntarily: your name, phone or WhatsApp number, email address, business name and requirement details when you call, email, message us on WhatsApp or request a quote.',
            'Project information: content, documents, brand assets and access details for third-party services that you choose to share with us for your project. Please do not send passwords or one-time passwords (OTPs) over WhatsApp or email.',
            'Technical data: basic server logs such as IP address, browser type, device type and pages visited, collected by our hosting provider for security, performance and troubleshooting.',
          ],
        },
        {
          heading: '2. How we use your information',
          bullets: [
            'To respond to your enquiries and prepare quotes or proposals.',
            'To design, develop, launch, maintain and support your website or web application.',
            'To raise invoices, collect payments and send service updates.',
            'To meet legal, tax, accounting and compliance obligations.',
            'To improve our website, services and customer experience.',
            'To prevent fraud, misuse and security incidents.',
          ],
        },
        {
          heading: '3. Consent and lawful basis',
          paragraphs: [
            'We process personal data based on your consent, to take steps at your request before entering into a contract, to perform a contract with you, and to comply with legal obligations under applicable Indian law, including the Digital Personal Data Protection Act, 2023. You can withdraw your consent at any time by contacting us, though this may affect our ability to serve you.',
          ],
        },
        {
          heading: '4. Sharing of information',
          paragraphs: [
            'We do not sell or rent your personal information. We share it only on a need-to-know basis with:',
          ],
          bullets: [
            'Service providers who help us run our business, such as hosting providers (for example Vercel), domain registrars, email and WhatsApp service providers, payment gateways and communication tools.',
            'Professional advisers such as accountants and tax consultants, where required for billing and compliance.',
            'Government authorities, courts or regulators when required by law or to protect our legal rights.',
            'Third-party platforms you choose to use on your project, such as Google, Meta or payment providers. Their handling of data is governed by their own privacy policies.',
          ],
        },
        {
          heading: '5. Cookies and analytics',
          paragraphs: [
            'This website does not use advertising cookies or third-party tracking pixels. Our hosting provider may use essential technical cookies or similar storage for security, load balancing and performance. If we add analytics tools in the future, we will update this policy and, where required, ask for your consent before doing so.',
          ],
        },
        {
          heading: '6. Data retention',
          paragraphs: [
            'We keep enquiry details for as long as needed to respond to you and maintain reasonable business records. Project records, invoices and compliance documents are kept for the period required under Indian tax and corporate laws. Data that is no longer needed is deleted or anonymised.',
          ],
        },
        {
          heading: '7. Data security',
          paragraphs: [
            'We use reasonable technical and organisational safeguards, including HTTPS, access controls and strong authentication, to protect personal information. However, no method of transmission over the internet or electronic storage is completely secure. Please avoid sharing sensitive credentials over WhatsApp or email and use a secure method for project access.',
          ],
        },
        {
          heading: '8. Your rights',
          paragraphs: [
            'Subject to applicable law, you may ask us to:',
          ],
          bullets: [
            'Confirm whether we process your personal data and provide access to it.',
            'Correct, complete or update inaccurate or incomplete data.',
            'Erase your personal data where it is no longer needed for the purpose it was collected.',
            'Withdraw your consent and nominate a representative to exercise your rights in case of death or incapacity.',
            'Raise a grievance about how we handle your personal data.',
          ],
        },
        {
          heading: '9. Children\'s privacy',
          paragraphs: [
            'Our website and services are intended for businesses and adults. We do not knowingly collect personal data of children below 18 years of age. If you believe a child has shared personal data with us, please contact us and we will delete it.',
          ],
        },
        {
          heading: '10. Third-party links',
          paragraphs: [
            'Our portfolio links to external websites, including playnent.com, purplekicks.com and manas-catering.vercel.app, which are not owned or controlled by us. Their privacy practices are governed by their own policies, and we are not responsible for their content or data handling.',
          ],
        },
        {
          heading: '11. Changes to this policy',
          paragraphs: [
            'We may update this privacy policy from time to time to reflect changes in our practices or the law. The revised version will be posted on this page with a new "Last updated" date.',
          ],
        },
        {
          heading: '12. Grievance officer and contact',
          paragraphs: [
            'For any privacy question, request or complaint, you can reach us using the details below. We will acknowledge your request and aim to resolve it within 30 days.',
          ],
          bullets: [
            `Grievance officer: Yallappa Hugar, Co-founder, ${site.name}.`,
            `Email: ${site.email}`,
            `Phone and WhatsApp: ${site.phoneDisplay}`,
            'Location: Bhopal, Madhya Pradesh, India.',
          ],
        },
      ]}
    />
  );
}
