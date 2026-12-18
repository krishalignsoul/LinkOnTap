import type { ButtonSize, ButtonVariant } from "@/components/common/Button/Button";
import type { CardRadius, CardVariant } from "@/components/common/Card/Card";
import type { ContainerSize } from "@/components/common/Container/Container";
import type { FooterSize, FooterVariant } from "@/components/common/Footer/Footer";
import type { HeaderSize, HeaderVariant } from "@/components/common/Header/Header";
import type { NavbarSize } from "@/components/common/Navbar/Navbar";

export interface ThemeConfig {
  defaultContainerSize: ContainerSize;
  defaultButtonVariant: ButtonVariant;
  defaultButtonSize: ButtonSize;
  defaultCardVariant: CardVariant;
  defaultCardRadius: CardRadius;
  defaultHeaderVariant: HeaderVariant;
  defaultHeaderSize: HeaderSize;
  defaultNavbarSize: NavbarSize;
  defaultFooterVariant: FooterVariant;
  defaultFooterSize: FooterSize;
  enableAnimations: boolean;
}

/**
 * Global non-CSS theme defaults.
 * Visual colors, spacing, and typography tokens are controlled via `src/app/globals.css`.
 */
export const themeConfig: ThemeConfig = {
  defaultContainerSize: "full",
  defaultButtonVariant: "primary",
  defaultButtonSize: "md",
  defaultCardVariant: "white",
  defaultCardRadius: "lg",
  defaultHeaderVariant: "navy",
  defaultHeaderSize: "md",
  defaultNavbarSize: "md",
  defaultFooterVariant: "navy",
  defaultFooterSize: "md",
  enableAnimations: true,
};
