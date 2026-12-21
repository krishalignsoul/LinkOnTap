import type { ButtonSize, ButtonVariant } from "@/components/common/Button/Button";
import type { CardRadius, CardVariant } from "@/components/common/Card/Card";
import type { ContainerSize } from "@/components/common/Container/Container";

export interface CrmThemeConfig {
  defaultContainerSize: ContainerSize;
  defaultButtonVariant: ButtonVariant;
  defaultButtonSize: ButtonSize;
  defaultCardVariant: CardVariant;
  defaultCardRadius: CardRadius;
  sidebarWidth: string;
  enableAnimations: boolean;
}

/**
 * CRM non-CSS theme defaults.
 * Independent from LandingPanel's theme settings.
 */
export const crmThemeConfig: CrmThemeConfig = {
  defaultContainerSize: "full",
  defaultButtonVariant: "primary",
  defaultButtonSize: "md",
  defaultCardVariant: "white",
  defaultCardRadius: "lg",
  sidebarWidth: "248px",
  enableAnimations: true,
};
