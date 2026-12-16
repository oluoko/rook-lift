import ContactForm from "@/components/contact-form";
import { Meta } from "@/components/meta";
import { env } from "@/env";

export const generateMetadata = () => {
  return Meta({
    title: "Contact Us",
    description: "Get in touch with us.",
  });
};

export default function ContactPage() {
  return (
    <div className="grid md:grid-cols-5 gap-4">
      <div className="md:col-span-2 p-2 md:p-4">
        <ContactForm />
      </div>
      <div className="md:col-span-3">
        <h1>Contact Us</h1>
        <p>
          If you have any questions or need assistance, please reach out to us
          at:
        </p>
        <ul>
          <li>
            WhatsApp:{" "}
            <a
              href={`https://wa.me/${env.NEXT_PUBLIC_CONTACT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I have a question and need assistance about your chess app, Rook Lift.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-green-500"
            >
              {env.NEXT_PUBLIC_CONTACT_PHONE}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
