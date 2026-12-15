import ContactForm from "@/components/contact-form";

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
          <li>Email: support@oluoko.dev</li>
          <li>Phone: +254 795 300 647</li>
        </ul>
      </div>
    </div>
  );
}
