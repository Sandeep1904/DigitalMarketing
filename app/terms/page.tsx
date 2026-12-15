import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of service | Contemporary Software Solutions',
  description:
    'Terms of service for website design, development, maintenance and monthly support services provided by Contemporary Software Solutions, Bhopal.',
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
            'We design, develop, host, maintain and support custom websites, e-commerce stores, web applications, local SEO setups and related digital services on a monthly subscription basis. What is included in your plan is defined in the written proposal, quotation or invoice shared with you. Anything not listed there is outside the scope and can be quoted separately.',
          ],
        },
        {
          heading: '2. Quotes and proposals',
          paragraphs: [
            'Written quotes are based on the requirements you share and are valid for 15 days unless stated otherwise. Final scope, monthly price and timeline are confirmed in writing over email or WhatsApp before work starts. If your requirements change after confirmation, the timeline and price may be revised with your approval.',
          ],
        },
        {
          heading: '3. Fees and taxes',
          bullets: [
            'Prices shown on this website are monthly charges in Indian Rupees, starting from ₹2,000 per month.',
            'Applicable GST and other statutory levies are charged extra.',
            'Domain registration, hosting, paid plugins, premium images or fonts, payment gateway fees, SMS or email credits and third-party subscriptions are not included unless specifically mentioned. They are billed at actual cost or paid by you directly.',
            'There is no separate one-time development fee unless a written proposal says otherwise.',
          ],
        },
        {
          heading: '4. Payment terms',
          paragraphs: [
            'Monthly plan charges are payable in advance. The first monthly payment is due before we start work, and subsequent payments are due on the same date each month from the start date. Custom projects are billed as an agreed monthly retainer in advance. Plans are recurring and continue each month until cancelled under section 12. If a payment fails or is delayed, we may pause work, maintenance or support, or suspend the website, until outstanding invoices are cleared. Delay in payment may also extend delivery timelines.',
          ],
        },
        {
          heading: '5. Timelines and delivery',
          paragraphs: [
            'Indicative timelines (3 to 5 days for Starter, 5 to 7 days for Growth, 7 to 10 days for Scale and agreed timelines for custom projects) begin only after we receive the first monthly payment, required content and all inputs from you. Delays in sharing content, feedback or approvals will extend the timeline by a similar period. Two rounds of design revisions are included before launch unless agreed otherwise. Ongoing changes after launch are covered as per your monthly plan. Extra pages, new features or large changes beyond your plan may be chargeable or may need a plan upgrade.',
          ],
        },
        {
          heading: '6. Your responsibilities',
          bullets: [
            'Provide accurate business information, content, images, logos and data needed for the project.',
            'Confirm that you own or have permission to use all content and materials you share with us.',
            'Review our work and give clear feedback or approval before launch.',
            'Keep your account credentials safe and use the website only for lawful purposes.',
            'Maintain an active monthly plan to keep the website live, maintained and supported.',
          ],
        },
        {
          heading: '7. Intellectual property and code',
          paragraphs: [
            'While you are subscribed to our services, we build, host, maintain and control the website code, design files and related project files. We do not hand over or transfer the source code at launch.',
            'You own your business content, logo, images, domain and third-party accounts that are registered in your name. You give us permission to use that material only to build, run and support your website.',
            'If you decide to move out of our services, after clearing all outstanding invoices and on written request, we will make the code and project files for your website available to you. We may charge a reasonable fee for export, migration or handover assistance if the work involved is substantial.',
            'Third-party assets such as fonts, icon libraries, plugins, stock images, open-source code and hosting platforms remain governed by their own licences. We may showcase your completed project in our portfolio and marketing materials unless you ask us in writing not to.',
          ],
        },
        {
          heading: '8. Third-party services and portfolio links',
          paragraphs: [
            'We are not affiliated with and do not control third-party platforms such as Vercel, WhatsApp, Google, payment gateways, domain registrars or the external websites linked in our portfolio. Their availability, pricing and policies are their own responsibility. We are not liable for outages, policy changes or actions taken by these third parties.',
          ],
        },
        {
          heading: '9. Maintenance, changes and support',
          paragraphs: [
            'Maintenance, security updates, backups and ongoing support are included in every monthly plan for as long as the plan is active. Each plan includes a set number of change requests per month as described on our pricing page. Small quick changes are usually handled at no extra cost, while large changes, new features or extra pages may require a plan upgrade or an additional quote. Support covers fixes for errors in our work and the changes included in your plan. It does not cover third-party outages or issues caused by changes made by you or others. Unused change requests do not carry forward unless agreed in writing.',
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
          heading: '12. Term, cancellation and refunds',
          bullets: [
            'Monthly plans are recurring and can be cancelled by giving us 30 days written notice on WhatsApp or email.',
            'Your plan remains active until the end of the notice period. Monthly fees already paid are non-refundable.',
            'If you cancel, we will keep your website live until the end of the paid period and then take it offline. Any outstanding invoices must be cleared before the code is made available under section 7.',
            'If we end an engagement without cause, we will refund fees paid for any full months not yet served.',
            'On cancellation, we can assist with migration or making the code available to you as described in section 7.',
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
            'We may update these terms from time to time. The version published on this page applies to new engagements from the date it is posted. Ongoing plans are governed by the terms in force at the time, and continued use of our services after an update means you accept the revised terms.',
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
