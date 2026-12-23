import { BadgeCheck, Bookmark, ContactRound, Paintbrush, ScanLine, Smartphone, StickyNote, Tag, UserRoundPlus } from "lucide-react";
import Container from "@/components/Container/Container";

const icons = {
  scan: ScanLine,
  bookmark: Bookmark,
  tag: Tag,
  note: StickyNote,
  save: UserRoundPlus,
  phone: Smartphone,
  payment: BadgeCheck,
  card: ContactRound,
  brand: Paintbrush,
};

interface BenefitsProps {
  content: readonly {
    icon: keyof typeof icons;
    title: string;
    description: string;
  }[];
}

export default function Benefits({ content }: BenefitsProps) {
  return (
    <section aria-label="Benefits" className="bg-sky/10 py-8 lg:py-10">
      <Container>
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {content.map(({ icon, title, description }) => {
            const Icon = icons[icon];
            return (
              <li key={icon} className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy text-white">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <h3 className="text-h2 font-bold tracking-tight text-navy">{title}</h3>
                  <p className="mt-1 text-description leading-relaxed text-ink/80">{description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
