"use client";

import { useId, type CSSProperties } from "react";

export type PhantomLayer =
  | "hood"
  | "ribbon-plume"
  | "ribbon-mid"
  | "ribbon-low"
  | "ribbon-shell"
  | "mask"
  | "eyes"
  | "ribbon-crest";

export const PHANTOM_LAYERS: { id: PhantomLayer; label: string; note: string }[] = [
  { id: "hood", label: "Hood", note: "Ink #050505 back silhouette & shadow folds" },
  { id: "ribbon-plume", label: "Ribbon 01 — Plume", note: "Upper-left sweeping Phantom Red ribbon" },
  { id: "ribbon-mid", label: "Ribbon 02 — Mid", note: "Middle-left tail ribbon" },
  { id: "ribbon-low", label: "Ribbon 03 — Low", note: "Lower-left sweep into chin point" },
  { id: "ribbon-shell", label: "Ribbon 04 — Shell", note: "Outer right red frame around the mask" },
  { id: "mask", label: "Mask", note: "Bone #F4F4F6 porcelain face & contour shade" },
  { id: "eyes", label: "Eyes", note: "Left (near) & right (far) ink eye apertures" },
  { id: "ribbon-crest", label: "Ribbon 05 — Crest", note: "Front lacquer hood crest & deep red crease" },
];

type Props = {
  size?: number | string;
  className?: string;
  style?: CSSProperties;
  hiddenLayers?: readonly PhantomLayer[];
  highlightLayer?: PhantomLayer | null;
  exploded?: boolean;
  label?: string;
  decorative?: boolean;
};

const EXPLODE_OFFSETS: Record<PhantomLayer, string> = {
  hood: "translate(-54px, -16px)",
  "ribbon-plume": "translate(-104px, -24px)",
  "ribbon-mid": "translate(-112px, 28px)",
  "ribbon-low": "translate(-86px, 74px)",
  "ribbon-shell": "translate(68px, -18px)",
  mask: "translate(38px, 0px)",
  eyes: "translate(66px, 6px)",
  "ribbon-crest": "translate(-18px, -42px)",
};

export function PhantomMark({
  size,
  className = "",
  style,
  hiddenLayers = [],
  highlightLayer = null,
  exploded = false,
  label = "Phantoms logo",
  decorative = false,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const g = (name: string) => `${uid}-${name}`;

  const layerStyle = (layer: PhantomLayer): CSSProperties => {
    const hidden = hiddenLayers.includes(layer);
    const dimmed = highlightLayer !== null && highlightLayer !== layer;
    return {
      opacity: hidden ? 0 : dimmed ? 0.14 : 1,
      transform: exploded ? EXPLODE_OFFSETS[layer] : "translate(0px, 0px)",
      transition: "opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
    };
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1302 1208"
      fill="none"
      width={size}
      height={size}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      className={`block shrink-0 overflow-visible select-none ${className}`}
      style={style}
    >
      <defs>
        <linearGradient id={g("ink")} gradientUnits="userSpaceOnUse" x1="368" y1="278" x2="818" y2="814">
          <stop stopColor="#19191c" />
          <stop offset=".26" stopColor="#050505" />
          <stop offset=".5" stopColor="#0a0a0b" />
          <stop offset=".73" stopColor="#050505" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id={g("back")} gradientUnits="userSpaceOnUse" x1="654" y1="790" x2="478" y2="895">
          <stop stopColor="#050505" />
          <stop offset=".43" stopColor="#020202" />
          <stop offset=".82" stopColor="#1a1a1d" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id={g("satin")} gradientUnits="userSpaceOnUse" x1="420" y1="510" x2="484" y2="675">
          <stop stopColor="#050505" />
          <stop offset=".7" stopColor="#0b0b0d" />
          <stop offset=".9" stopColor="#1d1d21" />
          <stop offset="1" stopColor="#35353a" />
        </linearGradient>
        <linearGradient id={g("plume")} gradientUnits="userSpaceOnUse" x1="310" y1="511" x2="494" y2="586">
          <stop stopColor="#7a0606" />
          <stop offset=".25" stopColor="#a80909" />
          <stop offset=".6" stopColor="#e10d0d" />
          <stop offset=".92" stopColor="#ff2a1a" />
        </linearGradient>
        <linearGradient id={g("specular")} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#7a0606" />
          <stop offset=".22" stopColor="#f62414" />
          <stop offset=".52" stopColor="#e10d0d" />
          <stop offset=".74" stopColor="#ff533b" />
          <stop offset="1" stopColor="#e10d0d" />
        </linearGradient>
        <linearGradient id={g("cut")} x1="0" y1="0" x2=".76" y2="1">
          <stop offset=".17" stopColor="#050505" />
          <stop offset=".42" stopColor="#9c0808" />
          <stop offset=".68" stopColor="#520404" />
          <stop offset="1" stopColor="#3a0303" />
        </linearGradient>
        <linearGradient id={g("feather")} x1=".3" y1=".12" x2=".76" y2=".57">
          <stop stopColor="#ff2818" />
          <stop offset=".46" stopColor="#e10d0d" />
          <stop offset="1" stopColor="#c40a0a" />
        </linearGradient>
        <linearGradient id={g("foil")} x1=".6" y1=".1" x2=".49" y2=".88">
          <stop stopColor="#4d0404" />
          <stop offset=".34" stopColor="#7a0606" />
          <stop offset=".7" stopColor="#e10d0d" />
          <stop offset=".93" stopColor="#a80909" />
          <stop offset="1" stopColor="#7a0606" />
        </linearGradient>
        <linearGradient id={g("shell")} x1=".64" y1=".02" x2=".83" y2=".88">
          <stop stopColor="#f51a12" />
          <stop offset=".08" stopColor="#cf0b0b" />
          <stop offset=".32" stopColor="#e10d0d" />
          <stop offset=".64" stopColor="#ea1111" />
          <stop offset=".82" stopColor="#9c0808" />
          <stop offset="1" stopColor="#2e0202" />
        </linearGradient>
        <linearGradient id={g("chrome")} x1=".42" y1=".2" x2=".83" y2=".81">
          <stop stopColor="#9c0808" />
          <stop offset=".15" stopColor="#ff2b1c" />
          <stop offset=".54" stopColor="#e10d0d" />
          <stop offset=".86" stopColor="#a80909" />
          <stop offset="1" stopColor="#4a0404" />
        </linearGradient>
        <linearGradient id={g("trim")} x1=".33" y1="0" x2=".43" y2="1">
          <stop stopColor="#ff3822" />
          <stop offset=".18" stopColor="#e10d0d" />
          <stop offset=".73" stopColor="#b80909" />
          <stop offset=".94" stopColor="#7a0606" />
          <stop offset="1" stopColor="#e10d0d" />
        </linearGradient>
        <linearGradient id={g("crease")} x1=".7" y1=".18" x2=".4" y2=".76">
          <stop stopColor="#260202" />
          <stop offset=".28" stopColor="#440303" />
          <stop offset=".61" stopColor="#7a0606" />
          <stop offset=".8" stopColor="#4d0404" />
          <stop offset="1" stopColor="#b80909" />
        </linearGradient>
        <radialGradient
          id={g("ceramic")}
          gradientUnits="userSpaceOnUse"
          cx="1149"
          cy="426"
          r="511"
          gradientTransform="matrix(1 0 0 1.52 0 -220)"
        >
          <stop stopColor="#ffffff" />
          <stop offset=".38" stopColor="#f7f7f9" />
          <stop offset=".64" stopColor="#f4f4f6" />
          <stop offset=".8" stopColor="#ececf0" />
          <stop offset=".94" stopColor="#e4e4e8" />
          <stop offset="1" stopColor="#d5d5dc" />
        </radialGradient>
        <linearGradient id={g("shade")} gradientUnits="userSpaceOnUse" x1="696" y1="432" x2="912" y2="569">
          <stop stopColor="#bcbcc4" />
          <stop offset=".18" stopColor="#d6d6dc" />
          <stop offset=".45" stopColor="#e7e7ec" />
          <stop offset=".78" stopColor="#ededf0" />
          <stop offset="1" stopColor="#f4f4f6" />
        </linearGradient>
        <linearGradient id={g("edge")} x1=".81" y1=".04" x2=".25" y2="1">
          <stop stopColor="#eaeaf0" />
          <stop offset="1" stopColor="#b1b1ba" />
        </linearGradient>
        <radialGradient id={g("orbit")} cx=".48" cy=".31" r=".73">
          <stop offset=".5" stopColor="#050505" />
          <stop offset=".87" stopColor="#0c0c0e" />
          <stop offset="1" stopColor="#1b1b20" />
        </radialGradient>
        <linearGradient id={g("inner")} x1=".58" y1=".45" x2=".74" y2=".9">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#ceced4" />
        </linearGradient>
        <linearGradient id={g("deep")} x1=".24" y1=".04" x2=".89" y2=".65">
          <stop stopColor="#e10d0d" />
          <stop offset=".22" stopColor="#7a0606" />
          <stop offset=".45" stopColor="#380202" />
          <stop offset=".6" stopColor="#c40a0a" />
          <stop offset=".77" stopColor="#450303" />
          <stop offset=".94" stopColor="#9c0808" />
          <stop offset="1" stopColor="#e10d0d" />
        </linearGradient>
        <linearGradient id={g("lacquer")} x1=".44" y1="0" x2=".56" y2="1">
          <stop stopColor="#e10d0d" />
          <stop offset=".15" stopColor="#b80909" />
          <stop offset=".32" stopColor="#c40a0a" />
          <stop offset=".5" stopColor="#e10d0d" />
          <stop offset=".74" stopColor="#a80909" />
          <stop offset="1" stopColor="#e10d0d" />
        </linearGradient>
        <linearGradient id={g("polish")} gradientUnits="userSpaceOnUse" x1="810" y1="39" x2="763" y2="768">
          <stop stopColor="#ff452e" />
          <stop offset=".14" stopColor="#e10d0d" />
          <stop offset=".34" stopColor="#ff331d" />
          <stop offset=".56" stopColor="#e10d0d" />
          <stop offset=".83" stopColor="#f01b12" />
          <stop offset="1" stopColor="#ff3f26" />
        </linearGradient>
        <linearGradient id={g("reflect")} x1=".27" y1=".52" x2=".68" y2=".64">
          <stop stopColor="#e10d0d" stopOpacity="0" />
          <stop offset=".52" stopColor="#f4f4f6" />
          <stop offset="1" stopColor="#ff4f33" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g data-layer="hood" style={layerStyle("hood")}>
        <path fill={`url(#${g("ink")})`} d="M551 90C600 84 622 94 644 111C556 178 497 260 450 367C393 556 241 703 101 774C221 743 271 754 329 757C460 749 549 893 748 1187C831 1104 881 1006 835 817L715 533L868 108C735 57 680 58 551 90Z" />
        <path fill={`url(#${g("back")})`} d="M645 110C494 230 442 391 477 511C507 667 588 737 679 864L748 1187C848 1078 886 959 745 723C599 490 597 236 798 115C718 65 622 57 551 90Q601 84 645 110Z" />
        <path fill={`url(#${g("satin")})`} d="M461 409C463 592 527 619 416 677C327 721 238 720 103 774C319 652 399 572 461 409Z" />
        <path fill={`url(#${g("crease")})`} d="M463 400C458 541 528 700 676 861C538 728 454 577 463 400Z" />
        <path fill="#8b8b93" opacity=".38" d="M466 389Q453 500 513 619Q451 515 466 389Z" />
      </g>

      <g data-layer="ribbon-plume" style={layerStyle("ribbon-plume")}>
        <path fill={`url(#${g("plume")})`} d="M100 774C365 594 355 530 427 370C483 225 550 156 645 110C515 228 487 320 452 465C421 626 398 672 100 774Z" />
        <path fill={`url(#${g("specular")})`} d="M100 774C303 665 379 633 415 485C449 336 524 193 645 110C543 197 483 317 453 471C426 614 389 667 247 713Q160 749 100 774Z" />
        <path fill="#ff6b4a" opacity=".55" d="M425 461Q482 207 645 110C529 187 460 320 425 461Z" />
      </g>

      <g data-layer="ribbon-mid" style={layerStyle("ribbon-mid")}>
        <path fill="#050505" d="M35 889C250 787 484 655 650 859C684 901 769 1034 748 1187C615 990 303 872 119 927C168 900 243 884 301 884Q194 837 35 889Z" />
        <path fill={`url(#${g("cut")})`} d="M66 875C396 784 674 813 731 1082C635 869 346 807 66 875Z" />
        <path fill={`url(#${g("foil")})`} d="M34 889C153 765 447 662 650 860C509 795 153 874 34 889Z" />
        <path fill={`url(#${g("feather")})`} d="M34 889C188 750 458 678 650 860C468 775 252 745 34 889Z" />
      </g>

      <g data-layer="ribbon-low" style={layerStyle("ribbon-low")}>
        <path fill={`url(#${g("foil")})`} d="M119 927C325 823 647 903 748 1187C642 1012 351 880 119 927Z" />
        <path fill={`url(#${g("trim")})`} d="M119 927C328 821 648 896 748 1187C648 995 371 856 119 927Z" />
        <path fill={`url(#${g("specular")})`} d="M119 927C302 830 584 889 713 1111C573 910 325 860 119 927Z" />
      </g>

      <g data-layer="ribbon-shell" style={layerStyle("ribbon-shell")}>
        <path fill={`url(#${g("shell")})`} d="M548 91C705 1 886 -10 1039 130C1170 244 1259 443 1189 700C1132 881 968 1051 748 1187C905 1005 706 805 594 645C460 455 573 229 777 121C707 73 630 65 548 91Z" />
        <path fill={`url(#${g("chrome")})`} d="M800 39C1098 85 1278 432 1162 736Q1073 981 748 1187Q996 995 1100 807C1256 511 1086 131 800 39Z" />
        <path fill="#ff331a" opacity=".68" d="M575 76Q801 -38 978 84Q809 -21 575 76Z" />
      </g>

      <g data-layer="mask" style={layerStyle("mask")}>
        <path fill={`url(#${g("ceramic")})`} d="M812 44C1004 66 1178 284 1184 506C1197 746 996 1025 748 1187C899 1047 983 805 945 756C911 714 804 697 725 519C651 355 717 207 921 124C882 80 859 58 812 44Z" />
        <path fill={`url(#${g("edge")})`} d="M1106 799Q999 973 783 1162Q994 1010 1106 799Z" />
        <path fill={`url(#${g("shade")})`} d="M853 165C763 231 727 333 808 403C868 455 924 488 947 582Q962 642 925 636C857 629 765 572 742 530Q685 437 706 356C730 275 774 212 853 165Z" />
        <path fill="#ffffff" opacity=".9" d="M766 293C747 404 844 410 906 505C852 426 742 397 766 293Z" />
        <path fill="#ffffff" d="M938 739C992 780 953 891 910 990Q992 777 914 728Z" />
      </g>

      <g data-layer="eyes" style={layerStyle("eyes")}>
        <g data-eye="near">
          <path fill={`url(#${g("inner")})`} d="M722 390C838 438 947 482 950 610Q950 618 943 619C843 635 707 539 722 390Z" />
          <path fill={`url(#${g("orbit")})`} d="M725 393C811 431 934 468 944 603Q945 613 938 613C836 626 714 529 725 393Z" />
        </g>
        <g data-eye="far">
          <path fill={`url(#${g("inner")})`} d="M1165 416C1059 464 1006 544 1008 609Q1008 616 1014 616C1116 609 1178 529 1165 416Z" />
          <path fill={`url(#${g("orbit")})`} d="M1161 420C1061 469 1013 544 1013 605Q1013 610 1017 610C1110 606 1173 518 1161 420Z" />
        </g>
      </g>

      <g data-layer="ribbon-crest" style={layerStyle("ribbon-crest")}>
        <path fill={`url(#${g("deep")})`} d="M548 91C693 3 856 21 941 122C757 180 663 360 715 493C757 599 844 687 940 742C974 762 960 824 948 868C908 1018 861 1099 748 1187C857 1065 832 934 688 779C575 656 509 538 547 387C574 282 700 161 777 121Q686 55 548 91Z" />
        <path fill={`url(#${g("crease")})`} d="M894 141C730 200 603 389 689 555C737 651 832 728 950 760C949 751 931 738 910 725C842 684 747 604 712 491C664 342 767 206 894 141Z" />
        <path fill={`url(#${g("lacquer")})`} d="M548 91C677 20 837 -1 941 122C809 162 666 289 665 448C662 596 808 722 950 758C976 785 944 895 905 983C861 1088 827 1117 748 1187C875 1056 841 900 698 736C542 558 531 290 828 124Q704 51 548 91Z" />
        <path fill={`url(#${g("polish")})`} d="M620 61Q812 -4 941 122C772 172 665 324 665 448C664 592 799 714 950 762C745 721 624 595 631 451C638 297 777 164 903 125C838 44 765 28 620 61Z" />
        <path fill={`url(#${g("reflect")})`} d="M658 341Q681 285 715 245Q678 284 658 341Z" />
        <path fill="#ff6647" opacity=".6" d="M839 142Q729 194 679 290Q743 189 839 142Z" />
        <path fill={`url(#${g("cut")})`} d="M742 761C856 938 850 1069 748 1187C869 1066 911 890 874 847Z" />
        <path fill={`url(#${g("crease")})`} d="M588 537C622 680 737 783 862 839C909 854 887 1016 828 1096C890 1004 911 917 902 840C770 790 637 681 588 537Z" />
        <path fill="#3d0303" opacity=".8" d="M674 77Q758 86 828 124L777 121Q733 91 674 77Z" />
        <path fill="#e10d0d" opacity=".82" d="M542 395C497 611 753 778 793 925C753 777 504 611 542 395Z" />
      </g>
    </svg>
  );
}
