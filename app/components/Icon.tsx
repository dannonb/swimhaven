import {
  SwimmingPoolIcon,
  BathtubIcon,
  WrenchIcon,
  SparkleIcon,
  FunnelIcon,
  BroomIcon,
  PhoneIcon,
  EnvelopeSimpleIcon,
  CheckCircleIcon,
  MapPinIcon,
  ClockIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";
import type { IconName } from "../content";

// Phosphor Icons (https://phosphoricons.com), MIT licensed.
const icons: Record<IconName | "phone" | "mail" | "check" | "pin" | "clock", PhosphorIcon> = {
  wave: SwimmingPoolIcon,
  spa: BathtubIcon,
  wrench: WrenchIcon,
  sparkle: SparkleIcon,
  filter: FunnelIcon,
  brush: BroomIcon,
  phone: PhoneIcon,
  mail: EnvelopeSimpleIcon,
  check: CheckCircleIcon,
  pin: MapPinIcon,
  clock: ClockIcon,
};

export default function Icon({
  name,
  size = 24,
  weight = "duotone",
  className,
}: {
  name: keyof typeof icons;
  size?: number;
  weight?: IconWeight;
  className?: string;
}) {
  const Cmp = icons[name];
  return <Cmp size={size} weight={weight} className={className} aria-hidden="true" />;
}
