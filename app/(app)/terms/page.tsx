import BackButton from "@/components/back-button";
import { Meta } from "@/components/meta";

export const contentWrapper = "mx-auto max-w-4xl px-4 py-10 md:px-6 lg:px-8";
export const headingClass =
  "mt-8 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl";
export const paragraphClass = "text-base leading-7 text-slate-700";
export const listClass =
  "list-disc space-y-2 pl-6 text-base leading-7 text-slate-700";

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h3 className={headingClass}>{title}</h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export const generateMetadata = () => {
  return Meta({
    title: "Terms and Conditions",
    description: "View the terms and conditions of Rook Lift.",
  });
};

export default async function TermsAndConditionsPage() {
  return (
    <main className={contentWrapper}>
      <BackButton />
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <header className="mb-8 border-b border-slate-200 pb-6">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Terms and Conditions
          </h1>
        </header>

        <div className="space-y-8 text-slate-700">
          <p className={paragraphClass}>
            These terms apply to your access to and use of Rook Lift, including
            purchases made through the platform. By browsing the platform or
            placing an order, you agree to these terms.
          </p>

          <PolicySection title="Payment and delivery">
            <p className={paragraphClass}>
              The total price, applicable taxes, delivery charges, payment
              methods, and estimated delivery information will be presented
              during checkout or in your order confirmation.
            </p>
            <p className={paragraphClass}>
              Delivery estimates are not guarantees. You are responsible for
              providing accurate delivery details.
            </p>
          </PolicySection>

          <PolicySection title="Returns and cancellations">
            <p className={paragraphClass}>
              Please review the return, refund, and cancellation information
              provided at checkout or with your order. For help, contact Rook
              Lift using its published support channel.
            </p>
            <p className={paragraphClass}>
              These terms do not limit consumer rights that cannot be excluded
              under applicable law.
            </p>
          </PolicySection>

          <PolicySection title="Acceptable use">
            <p className={paragraphClass}>
              You may not use the platform unlawfully, interfere with its
              operation, attempt unauthorized access, or submit false or
              fraudulent orders.
            </p>
            <p className={paragraphClass}>
              The platform and its original content, including its name and
              branding, may not be copied or reused without permission, except
              as allowed by law.
            </p>
          </PolicySection>

          <PolicySection title="Liability and changes">
            <p className={paragraphClass}>
              To the extent allowed by applicable law, Rook Lift is not liable
              for indirect or consequential losses arising from use of the
              platform.
            </p>
            <p className={paragraphClass}>
              Nothing in these terms excludes liability or rights that cannot
              legally be excluded.
            </p>
            <p className={paragraphClass}>
              We may update these terms by posting a revised version here. The
              updated terms apply from the date they are posted, subject to
              applicable law.
            </p>
          </PolicySection>
        </div>
      </article>
    </main>
  );
}
