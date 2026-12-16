import { Meta } from "@/components/meta";

export const generateMetadata = () => {
  return Meta({
    title: "Frequently Asked Questions",
    description: "Find answers to common questions about our service.",
  });
};

export default function FAQsPage() {
  return (
    <div>
      <h1>Frequently Asked Questions</h1>
      <ul>
        <li>
          <h2>Question 1</h2>
          <p>Answer to question 1.</p>
        </li>
        <li>
          <h2>Question 2</h2>
          <p>Answer to question 2.</p>
        </li>
      </ul>
    </div>
  );
}
