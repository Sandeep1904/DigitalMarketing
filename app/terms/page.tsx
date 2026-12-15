import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of service | Contemporary Software Solutions',
  description:
    'Terms of service for website design, development and related digital services provided by Contemporary Software Solutions, Bhopal.',
};

export default function TermsOfServicePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of service"
      updated="15 December 2026"
      intro={`These terms of service govern your use of this website and the services provided by ${site.name}, a digital studio based in Bhopal, Madhya Pradesh, India. By making an enquiry, accepting a quote or using our services, you agree to these terms.`}
      sections={[
        {
          heading: '1. Services',
          paragraphs: [
            'We design and develop custom websites, e-commerce stores, web applications, local SEO setups and related maintenance services. What is included in your project is defined in the written proposal, quotation or invoice shared with you. Anything not listed there is outside the scope and can be quoted separately.',
          ],
        },
        {
          heading: '2. Quotes and proposals',
          paragraphs: [
            'Written quotes are based on the requirements you share and are valid for 15 days unless stated otherwise. Final scope, price and timeline are confirmed in writing over email or WhatsApp before work starts. If your requirements change after confirmation, the timeline and price may be revised with your approval.',
          ],
        },
        {
          heading: '3. Fees and taxes',
          bullets: [
            'Prices shown on this website are indicative starting prices in Indian Rupees.',
            'Applicable GST and other statutory levies are charged extra.',
            'Domain registration, hosting, paid plugins, premium images or fonts, payment gateway fees, SMS or email credits and third-party subscriptions are not included unless specifically mentioned. They are billed at actual cost or paid by you directly.',
          ],
        },
        {
          heading: '4. Payment terms',
          paragraphs: [
            'Unless agreed otherwise in writing, 50% of the project fee is payable in advance to start work and the balance is payable before the website goes live or the code is handed over. Maintenance or retainer plans are billed in advance as per the chosen plan. Delayed payments may delay delivery, and we may pause work or withhold launch and handover until outstanding invoices are cleared.',
          ],
        },
        {
          heading: '5. Timelines and delivery',
          paragraphs: [
            'Package timelines (3 days for Starter, 7 days for Growth and 10 days for Scale) and custom timelines begin only after we receive the advance payment, required content and all inputs from you. Delays in sharing content, feedback or approvals will extend the timeline by a similar period. Every package includes two rounds of design revisions unless agreed otherwise. Extra pages, features or content changes after launch are chargeable.',
          ],
        },
        {
          heading: '6. Your responsibilities',
          bullets: [
            'Provide accurate business information, content, images, logos and data needed for the project.',
            'Confirm that you own or have permission to use all content and materials you share with us.',
            'Review our work and give clear feedback or approval before launch.',
            'Keep your account credentials safe and use the website only for lawful purposes.',
          ],
        },
        {
          heading: '7. Intellectual property',
          paragraphs: [
            'After full payment, ownership of the final custom code and design created for your project is transferred to you. Until full payment is received, all work remains our property. Third-party assets such as fonts, icon libraries, plugins, stock images, open-source code and hosting platforms remain governed by their own licences. We may showcase your completed project in our portfolio and marketing materials unless you ask us in writing not to.',
          ],
        },
        {
          heading: '8. Third-party services and portfolio links',
          paragraphs: [
            'We are not affiliated with and do not control third-party platforms such as Vercel, WhatsApp, Google, payment gateways, domain registrars or the external websites linked in our portfolio. Their availability, pricing and policies are their own responsibility. We are not liable for outages, policy changes or actions taken by these third parties.',
          ],
        },
        {
          heading: '9. Support, maintenance and bugs',
          paragraphs: [
            'Free support periods are 1 month for Starter, 3 months for Growth and 6 months for Scale, starting from launch. Support covers fixes for errors in the delivered work and minor content help. It does not cover new features, third-party outages or issues caused by changes made by you or others. After the free period, maintenance plans are optional and governed by the agreed plan.',
          ],
        },
        {
          heading: '10. No guarantee of business results',
          paragraphs: [
            'We build websites using good industry practice, but we do not guarantee specific search rankings, website traffic, leads, sales or revenue. Search and advertising results depend on third-party algorithms, competition and market factors outside our control.',
          ],
        },
        {
          heading: '11. Limitation of liability',
          paragraphs: [
            'To the maximum extent permitted by law, our total liability for any claim relating to a project is limited to the fees paid by you for that project. We are not liable for indirect, incidental or consequential losses, including loss of profit, data or business opportunity. Nothing in these terms limits any liability that cannot be limited under applicable law.',
          ],
        },
        {
          heading: '12. Termination and refunds',
          bullets: [
            'Either party may end an engagement by giving written notice.',
            'Advance payments cover planning and development time and are non-refundable once work has started.',
            'If you cancel after work has started, you will be invoiced for the work completed until the date of cancellation, and any unused balance after adjusting for that work will be refunded.',
            'If we end the engagement without cause, we will refund fees paid for work that has not been delivered.',
            'If you are not satisfied with the first design draft and we cannot resolve it, you may cancel before further development and receive a refund of the unused balance after adjusting for work completed.',
          ],
        },
        {
          heading: '13. Governing law and jurisdiction',
          paragraphs: [
            'These terms are governed by the laws of India. Any dispute will first be addressed through good-faith discussion. Subject to applicable law, the courts and tribunals at Bhopal, Madhya Pradesh will have exclusive jurisdiction.',
          ],
        },
        {
          heading: '14. Changes to these terms',
          paragraphs: [
            'We may update these terms from time to time. The version published on this page applies to new engagements from the date it is posted. Projects already confirmed under a written proposal are governed by the terms agreed at that time.',
          ],
        },
        {
          heading: '15. Contact us',
          paragraphs: [
            'If you have any questions about these terms or a project, please contact us:',
          ],
          bullets: [
            `${site.name}, Bhopal, Madhya Pradesh, India.`,
            `Email: ${site.email}`,
            `Phone and WhatsApp: ${site.phoneDisplay}`,
          ],
        },
      ]}
    />
  );
}
