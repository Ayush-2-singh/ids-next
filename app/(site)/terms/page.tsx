import type { Metadata } from 'next';
import { Prose } from '@/components/site-page';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'Terms for using the platform, the demo workspace and this website.',
};

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-50">
        <div className="container-page py-14">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-brand-900">Terms of use</h1>
          <p className="mt-3 text-sm text-ink-600">Last updated 6 December 2026 · Sample text for a practice rebuild.</p>
        </div>
      </section>

      <Prose>
        <p>
          These terms govern use of this website and the demonstration workspace. They are sample terms written for a product
          reconstruction and are not a commercial agreement. A live subscription is governed by a signed order form and a
          master services agreement.
        </p>

        <h2>1. The demo workspace</h2>
        <p>
          The operating screens use sample data for a fictional property. No reservation, payment, message or guest record is
          created, sent or stored. Do not enter real personal data, card numbers or confidential information into the demo.
        </p>

        <h2>2. Accounts and access</h2>
        <p>
          Live accounts are issued to named users under role templates. Users must keep credentials confidential, use
          multi-factor authentication where enabled, and report suspected compromise immediately. Access may be suspended for
          security or non-payment.
        </p>

        <h2>3. Acceptable use</h2>
        <ul>
          <li>Do not attempt to access data belonging to another property or user.</li>
          <li>Do not use the platform to store unlawful content or to send unsolicited messages.</li>
          <li>Do not reverse engineer, scrape or resell the service except as permitted by a partner agreement.</li>
          <li>Do not interfere with the availability or integrity of the service.</li>
        </ul>

        <h2>4. Availability</h2>
        <p>
          Live plans carry the uptime commitment stated in the order form. Planned maintenance is notified in advance. The demo
          is provided as-is, without an availability commitment.
        </p>

        <h2>5. Fees</h2>
        <p>
          Subscription fees are based on room count and enabled modules, invoiced monthly or annually in advance. Taxes are
          added where applicable. Implementation and migration work is quoted separately.
        </p>

        <h2>6. Data ownership</h2>
        <p>
          The property owns its guest, staff and financial data. The platform processes it on instruction and returns or
          deletes it at the end of the agreement, subject to legal retention requirements. Export is available in documented
          formats.
        </p>

        <h2>7. Intellectual property</h2>
        <p>
          The software, documentation and this website are owned by their respective rights holders. Brand names and logos
          shown in this practice rebuild belong to their owners and are used only for layout study.
        </p>

        <h2>8. Liability</h2>
        <p>
          To the extent permitted by law, the platform is not liable for indirect or consequential loss, or for loss of profit
          or data arising from misuse of the demo. Liability under a live agreement is set out in that agreement.
        </p>

        <h2>9. Changes and contact</h2>
        <p>
          We may update these terms and will post the revised date. Questions: legal@example.com.
        </p>
      </Prose>
    </>
  );
}
