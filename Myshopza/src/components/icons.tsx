/**
 * Every icon on the site, from Font Awesome Free (https://fontawesome.com).
 * Icons: CC BY 4.0. Code: MIT. Copyright Fonticons, Inc. No visible footer credit, by the owner's choice.
 *
 * The site used Lucide before, so each icon keeps the name it had there (ShoppingBasket, MapPin, …) and the same
 * props (className, aria-hidden, style). Only this file decides which Font Awesome icon each name shows. Use the free
 * solid set; Pro icons are paid. Add a new icon here, never import @fortawesome packages directly in a page.
 */
import type { IconDefinition } from "@fortawesome/fontawesome-common-types";
import { faAndroid, faApple } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowRight,
  faArrowRightArrowLeft,
  faArrowTrendUp,
  faArrowUp,
  faBars,
  faBasketShopping,
  faBell,
  faBookOpen,
  faBox,
  faBoxesStacked,
  faBoxOpen,
  faBreadSlice,
  faBuilding,
  faBuildingColumns,
  faBullhorn,
  faCalendarDays,
  faCamera,
  faCartShopping,
  faChartColumn,
  faCheck,
  faChevronDown,
  faChevronLeft,
  faChevronRight,
  faCircleExclamation,
  faClipboardList,
  faClock,
  faComment,
  faCouch,
  faCreditCard,
  faCubes,
  faDisplay,
  faDownload,
  faEnvelope,
  faEyeSlash,
  faFileExcel,
  faFileInvoice,
  faFish,
  faGaugeHigh,
  faGift,
  faGlobe,
  faHouse,
  faKey,
  faLanguage,
  faLocationArrow,
  faLocationCrosshairs,
  faLocationDot,
  faLock,
  faMagnifyingGlass,
  faMapLocationDot,
  faMessage,
  faMobileScreenButton,
  faMoneyBill,
  faMotorcycle,
  faMugHot,
  faPause,
  faPaw,
  faPercent,
  faPhone,
  faPills,
  faPlay,
  faPowerOff,
  faReceipt,
  faReply,
  faRightLeft,
  faRotateLeft,
  faRoute,
  faScrewdriverWrench,
  faShieldHalved,
  faShirt,
  faShuffle,
  faSliders,
  faStar,
  faStore,
  faTableCells,
  faTableCellsLarge,
  faTableColumns,
  faTag,
  faTicket,
  faTrashCan,
  faTruck,
  faUserGear,
  faUserGroup,
  faUsers,
  faWallet,
  faWandMagicSparkles,
  faWarehouse,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import type { CSSProperties } from "react";

export interface IconProps {
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
  "aria-label"?: string;
  /** Accepted so the Lucide-era call sites still compile; Font Awesome icons are filled, so it has no effect. */
  strokeWidth?: number | string;
}

export type IconType = (props: IconProps) => React.JSX.Element;

/**
 * Draws a Font Awesome icon as a plain inline SVG in the current text colour. The drawing is centred in a square with
 * a little room around it, so it fills its box the way the Lucide icons did and the layouts keep their balance.
 */
function fa(def: IconDefinition): IconType {
  const [w, h, , , path] = def.icon;
  const box = Math.max(w, h) * 1.2;
  const viewBox = `${(w - box) / 2} ${(h - box) / 2} ${box} ${box}`;
  const paths = Array.isArray(path) ? path : [path];
  function Icon({ className, style, strokeWidth: _ignored, "aria-label": label, "aria-hidden": hidden }: IconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        width={24}
        height={24}
        fill="currentColor"
        className={className}
        style={style}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : (hidden ?? true)}
        focusable="false"
      >
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    );
  }
  Icon.displayName = `FontAwesome(${def.iconName})`;
  return Icon;
}

// Arrows and controls
export const ArrowRight = fa(faArrowRight);
export const ArrowUp = fa(faArrowUp);
export const ArrowLeftRight = fa(faArrowRightArrowLeft);
export const ChevronDown = fa(faChevronDown);
export const ChevronLeft = fa(faChevronLeft);
export const ChevronRight = fa(faChevronRight);
export const CornerUpLeft = fa(faReply);
export const RotateCcw = fa(faRotateLeft);
export const Replace = fa(faRightLeft);
export const Shuffle = fa(faShuffle);
export const Check = fa(faCheck);
export const X = fa(faXmark);
export const Menu = fa(faBars);
export const Play = fa(faPlay);
export const Pause = fa(faPause);
export const Power = fa(faPowerOff);
export const Download = fa(faDownload);
export const Search = fa(faMagnifyingGlass);
export const TrendingUp = fa(faArrowTrendUp);

// Shops and products
export const Store = fa(faStore);
export const ShoppingBasket = fa(faBasketShopping);
export const ShoppingCart = fa(faCartShopping);
export const Shirt = fa(faShirt);
export const Pill = fa(faPills);
export const Wrench = fa(faScrewdriverWrench);
export const Smartphone = fa(faMobileScreenButton);
export const Sparkles = fa(faWandMagicSparkles);
export const PawPrint = fa(faPaw);
export const Croissant = fa(faBreadSlice);
export const Fish = fa(faFish);
export const BookOpen = fa(faBookOpen);
export const Flower2 = fa(faGift);
export const Sofa = fa(faCouch);
export const Coffee = fa(faMugHot);
export const Package = fa(faBox);
export const PackageX = fa(faBoxOpen);
export const Boxes = fa(faBoxesStacked);
export const Warehouse = fa(faWarehouse);
export const Tag = fa(faTag);
export const Star = fa(faStar);

// Money
export const Wallet = fa(faWallet);
export const Banknote = fa(faMoneyBill);
export const CreditCard = fa(faCreditCard);
export const Landmark = fa(faBuildingColumns);
export const Receipt = fa(faReceipt);
export const ReceiptText = fa(faFileInvoice);
export const BadgePercent = fa(faPercent);
export const TicketPercent = fa(faTicket);

// Delivery and places
export const Bike = fa(faMotorcycle);
export const Truck = fa(faTruck);
export const Route = fa(faRoute);
export const MapPin = fa(faLocationDot);
export const MapPinned = fa(faMapLocationDot);
export const Navigation = fa(faLocationArrow);
export const LocateFixed = fa(faLocationCrosshairs);
export const House = fa(faHouse);
export const Building2 = fa(faBuilding);
export const Globe = fa(faGlobe);

// The dashboard
export const LayoutDashboard = fa(faTableCellsLarge);
export const LayoutGrid = fa(faTableCells);
export const LayoutTemplate = fa(faTableColumns);
export const ChartColumn = fa(faChartColumn);
export const Gauge = fa(faGaugeHigh);
export const ClipboardList = fa(faClipboardList);
export const FileSpreadsheet = fa(faFileExcel);
export const SlidersHorizontal = fa(faSliders);
export const CalendarClock = fa(faCalendarDays);
export const Clock = fa(faClock);
export const Blocks = fa(faCubes);
export const MonitorSmartphone = fa(faDisplay);

// People, messages and security
export const Users = fa(faUsers);
export const UsersRound = fa(faUserGroup);
export const UserCog = fa(faUserGear);
export const Megaphone = fa(faBullhorn);
export const Bell = fa(faBell);
export const Mail = fa(faEnvelope);
export const Phone = fa(faPhone);
export const MessageCircle = fa(faComment);
export const MessageSquare = fa(faMessage);
export const Languages = fa(faLanguage);
export const Camera = fa(faCamera);
export const Lock = fa(faLock);
export const KeyRound = fa(faKey);
export const ShieldCheck = fa(faShieldHalved);
export const EyeOff = fa(faEyeSlash);
export const AlertCircle = fa(faCircleExclamation);
export const Trash2 = fa(faTrashCan);

// Brand marks (Font Awesome Free brands; the logos are trademarks of their owners)
export const AppleLogo = fa(faApple);
export const AndroidLogo = fa(faAndroid);
