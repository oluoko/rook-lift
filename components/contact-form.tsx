"use client";

import { useState, useTransition, FormEvent, ChangeEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  sendContactConfirmationEmail,
  sendContactUsEmail,
} from "@/lib/email/contact";

type ContactFormState = {
  firstName: string;
  lastName: string;
  subject: string;
  email: string;
  message: string;
};

const initialState: ContactFormState = {
  firstName: "",
  lastName: "",
  subject: "",
  email: "",
  message: "",
};

const fieldClass =
  "w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all";

export default function ContactForm({ className }: { className?: string }) {
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [hasError, setHasError] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const showError = () => {
    setHasError(true);
    toast.error("Could not send message", {
      description: "There was an error when sending your message",
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setHasError(false);

    startTransition(async () => {
      try {
        const result = await sendContactUsEmail({ contactData: form });

        if (!result.success) {
          showError();
          return;
        }
      } catch (error) {
        console.error("Error sending contact email:", error);
        showError();
        return;
      }

      try {
        await sendContactConfirmationEmail({
          to: form.email,
          firstName: form.firstName,
        });
      } catch (error) {
        console.error("Error sending confirmation email:", error);
      }

      toast.success("Message sent successfully!", {
        description: "We'll get back to you soon.",
      });
      setForm(initialState);
    });
  };

  return (
    <div className={cn("p-4 border rounded-lg", className)}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            required
            placeholder="First name"
            className={fieldClass}
          />
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            required
            placeholder="Last name"
            className={fieldClass}
          />
        </div>

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="Email"
          className={fieldClass}
        />

        <input
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          placeholder="What is this about?"
          className={fieldClass}
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Tell me more about how I can help you..."
          className={cn(fieldClass, "resize-none")}
        />

        {hasError && (
          <p className="text-sm text-destructive">
            Something went wrong sending that. Give it another shot in a bit.
          </p>
        )}

        <Button
          type="submit"
          disabled={isPending}
          variant="secondary"
          className="w-full text-background"
        >
          <Send className="h-4 w-4" />
          {isPending ? "Sending..." : "Send message"}
        </Button>
      </form>
      {process.env.NEXT_PUBLIC_CONTACT_EMAIL && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Prefer direct email?{" "}
          <a
            href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}
            className="text-primary underline underline-offset-4"
          >
            {process.env.NEXT_PUBLIC_CONTACT_EMAIL}
          </a>
        </p>
      )}
    </div>
  );
}
