import type { Metadata } from 'next';
import { Prose } from '@/components/site-page';

export const metadata: Metadata = {
  title: 'Privacy notice',
  description: 'How the platform handles personal data for hotel guests, staff and website visitors.',
};

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-50">
        <div className="container-page py-14">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-brand-900">Privacy notice</h1>
          <p className="mt-3 text-sm text-ink-600">Last updated 6 December 2026 · Sample text for a practice rebuild.</p>
        </div>
      </section>

      <Prose>
        <p>
          This notice describes how the platform handles personal data when a property uses it to run operations, and when you
          visit this marketing site. It is sample text written for a product reconstruction, not a legal document.
        </p>

        <h2>1. Who is responsible</h2>
        <p>
          For guest and staff data entered into the platform, the hotel or group that operates the property is the data
          controller. The platform acts as a processor on the property’s instructions. For this marketing site and sales
          enquiries, the platform operator is the controller.
        </p>

        <h2>2. What we collect</h2>
        <ul>
          <li><strong>Guest data:</strong> name, contact details, identity document data where legally required, stay history, preferences, folio and payment references.</li>
          <li><strong>Staff data:</strong> name, role, property, shift and attendance records, training and payroll inputs.</li>
          <li><strong>Website data:</strong> pages visited, device and browser information, and any details you submit in a demo or contact form.</li>
        </ul>

        <h2>3. Why we use it</h2>
        <p>
          To provide the service, take and settle payments, meet tax and immigration obligations, secure the property, support
          users, improve the product and respond to enquiries. We do not sell personal data, and we do not use guest data for
          advertising.
        </p>

        <h2>4. Payments</h2>
        <p>
          Card data is tokenised by the payment provider. The platform stores the token and the transaction reference, not the
          full card number. Refunds and chargebacks are handled through the same provider.
        </p>

        <h2>5. Retention</h2>
        <p>
          Guest folios and tax records are retained for the period required by applicable law. Marketing preferences and demo
          enquiries are retained until withdrawn or for 24 months. Backups expire on a rolling 35-day cycle.
        </p>

        <h2>6. Sharing</h2>
        <p>
          Data is shared with sub-processors that provide hosting, payments, messaging and support tooling, under contract and
          only for the agreed purpose. A current sub-processor list is available on request. Channel partners receive the
          reservation data needed to honour a booking.
        </p>

        <h2>7. Security</h2>
        <p>
          Access is role-based and scoped by property and department. Data is encrypted in transit and at rest, administrative
          actions are audited, and recovery is tested. See the security page for the control summary.
        </p>

        <h2>8. Your rights</h2>
        <p>
          Depending on your jurisdiction, you may request access, correction, deletion, restriction or portability of your
          personal data, and object to certain processing. Guests should contact the property that holds their record. Website
          visitors can contact the platform operator.
        </p>

        <h2>9. Contact</h2>
        <p>
          Privacy enquiries: privacy@example.com. Data protection officer: dpo@example.com. Postal address: 12 Residency Road,
          Bengaluru 560025, India.
        </p>
      </Prose>
    </>
  );
}
