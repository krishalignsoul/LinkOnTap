import {
  CircleHelp,
  Home,
  Images,
  Layers,
  Lightbulb,
  ListOrdered,
  MessageSquare,
  PanelTop,
  PlayCircle,
  Zap,
} from "lucide-react";
import { CRM_ROUTES } from "@/constants/routes";
import type { NavLink } from "@/config/crm/navigation.config";

const homeHref = CRM_ROUTES.home;

interface HomeSection extends NavLink {
  headline?: string;
}

export const crmHomeSections: readonly HomeSection[] = [
  {
    id: "hero",
    label: "Hero Section",
    href: `${homeHref}/hero`,
    icon: PanelTop,
  },
  {
    id: "quick-value",
    label: "Quick Value Strip",
    href: `${homeHref}/quick-value`,
    icon: Zap,
  },
  {
    id: "live-demo",
    label: "Live Demo",
    href: `${homeHref}/live-demo`,
    icon: PlayCircle,
  },
  {
    id: "problem-solution",
    label: "Problem & Solution",
    href: `${homeHref}/problem-solution`,
    icon: Lightbulb,
  },
  {
    id: "core-features",
    label: "Core Features",
    href: `${homeHref}/core-features`,
    icon: Layers,
  },
  {
    id: "how-it-works",
    label: "How It Works",
    href: `${homeHref}/how-it-works`,
    icon: ListOrdered,
  },
  {
    id: "screen-gallery",
    label: "Screen Gallery",
    href: `${homeHref}/screen-gallery`,
    icon: Images,
  },
  {
    id: "testimonials",
    label: "Testimonials",
    href: `${homeHref}/testimonials`,
    icon: MessageSquare,
  },
  {
    id: "mini-faq",
    label: "Mini FAQ",
    href: `${homeHref}/mini-faq`,
    icon: CircleHelp,
  },
];

export const crmHomeNavigation = {
  id: "home",
  label: "Home",
  href: homeHref,
  icon: Home,
  children: crmHomeSections,
} as const;
