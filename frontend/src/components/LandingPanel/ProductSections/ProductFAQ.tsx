import FAQ, { type FAQProps } from "@/components/common/FAQ/FAQ";

interface ProductFAQProps {
  id: string;
  content: Pick<FAQProps, "heading" | "questions">;
}

export default function ProductFAQ({ id, content }: ProductFAQProps) {
  return (
    <FAQ
      id={id}
      heading={content.heading}
      questions={content.questions}
    />
  );
}
