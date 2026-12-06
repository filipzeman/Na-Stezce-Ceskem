import {
  ArrowDownToLine,
  ArrowRightFromLine,
  BadgeEuro,
  Bed,
  Building2,
  BusFront,
  Castle,
  ChessRook,
  Church,
  Clock,
  Coffee,
  Croissant,
  Droplet,
  Droplets,
  EvCharger,
  Flag,
  Footprints,
  Globe,
  Hotel,
  House,
  Info,
  Landmark,
  LayoutGrid,
  Link,
  Mail,
  Map,
  MapPin,
  Mountain,
  Package,
  Phone,
  Ship,
  ShoppingBasket,
  Signpost,
  SquareParking,
  Stamp,
  Telescope,
  Tent,
  TrainFront,
  TreePine,
  Utensils,
  Waves,
  type LucideIcon,
} from "lucide-react";
import "../styles/site-icon.css";

const icons: Partial<Record<string, LucideIcon>> = {
  ArrowDownToLine,
  ArrowRightFromLine,
  BadgeEuro,
  Bed,
  Building2,
  BusFront,
  Castle,
  ChessRook,
  Church,
  Clock,
  Coffee,
  Croissant,
  Droplet,
  Droplets,
  EvCharger,
  Flag,
  Footprints,
  Globe,
  Hotel,
  House,
  Info,
  Landmark,
  LayoutGrid,
  Link,
  Mail,
  Map,
  MapPin,
  Mountain,
  Package,
  Phone,
  Ship,
  ShoppingBasket,
  Signpost,
  SquareParking,
  Stamp,
  Telescope,
  Tent,
  TrainFront,
  TreePine,
  Utensils,
  Waves,
};

export default function GuideIcon({
  name,
  size = 19,
  noBackground = false,
  notInteractive = false,
}: {
  name?: string;
  size?: number;
  noBackground?: boolean;
  notInteractive?: boolean;
}) {
  const Icon = name ? icons[name] : undefined;
  return Icon ? (
    <span
      className={`icon site-icon ${noBackground ? "no-background" : ""} ${notInteractive ? "not-interactive" : ""}`}
    >
      <Icon size={size} strokeWidth={1.5} />
    </span>
  ) : null;
}
