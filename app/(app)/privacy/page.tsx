import { Meta } from "@/components/meta";
import { contentWrapper, paragraphClass, PolicySection } from "../terms/page";
import BackButton from "@/components/back-button";

export const generateMetadata = () => {
  return Meta({
    title: "Privacy Policy ",
    description: "View the privacy policy of Rook Lift.",
  });
};

export default async function PrivacyPolicyPage() {
  return (
    <main className={contentWrapper}>
      <BackButton />
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <header className="mb-8 border-b border-slate-200 pb-6">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Privacy Policy
          </h1>
        </header>

        <div className="space-y-8 text-slate-700">
          <p className={paragraphClass}>
            This policy explains how Rook Lift handles personal information when
            you browse the platform, place an order, or contact us.
          </p>

          <PolicySection title="Information we may collect">
            <p className={paragraphClass}>
              Depending on your use of the platform, we may collect contact and
              delivery details, order information, messages sent to customer
              support, and basic technical information such as browser or device
              data.
            </p>
            <p className={paragraphClass}>
              Payments may be processed by third-party payment providers. Rook
              Lift should not store full payment-card credentials unless its
              systems are specifically designed and authorized to do so.
            </p>
          </PolicySection>

          <PolicySection title="How we use information">
            <p className={paragraphClass}>
              We may use information to process and deliver orders, respond to
              inquiries, maintain and secure the platform, prevent fraud, and
              meet legal obligations.
            </p>
            <p className={paragraphClass}>
              We will use information for marketing only where permitted by law
              and, where required, with your consent. You can opt out of
              marketing communications at any time.
            </p>
          </PolicySection>

          <PolicySection title="When information is shared">
            <p className={paragraphClass}>
              We may share relevant information with service providers who help
              operate the platform, such as payment processors, delivery
              services, and hosting providers.
            </p>
            <p className={paragraphClass}>
              We may also disclose information when required by law or necessary
              to protect rights, safety, and security.
            </p>
          </PolicySection>

          <PolicySection title="Retention and security">
            <p className={paragraphClass}>
              We retain personal information only for as long as reasonably
              necessary for the purposes described above and to meet legal
              obligations.
            </p>
            <p className={paragraphClass}>
              We use reasonable safeguards to protect information, but no method
              of electronic transmission or storage is completely secure.
            </p>
          </PolicySection>

          <PolicySection title="Your choices and contact">
            <p className={paragraphClass}>
              Depending on where you live, you may have the right to request
              access to, correction of, or deletion of your personal
              information, or to object to or restrict certain processing.
            </p>
            <p className={paragraphClass}>
              Contact Rook Lift using its published support channel to make a
              request or ask a privacy question.
            </p>
          </PolicySection>

          <PolicySection title="Policy updates">
            <p className={paragraphClass}>
              We may update this policy from time to time. The current version
              will be posted here and applies from the date of posting, subject
              to applicable law.
            </p>
          </PolicySection>
        </div>
      </article>
    </main>
  );
}
