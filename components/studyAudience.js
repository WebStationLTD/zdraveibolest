import { HeartIcon, UserGroupIcon } from "@heroicons/react/24/outline";

export const STUDY_AUDIENCES = [
  {
    value: "patients",
    tag: 48,
    label: "Пациенти",
    Icon: UserGroupIcon,
    appearance: "border-transparent bg-[#04737d] text-white",
    hover: "hover:bg-[#035057]",
    badgeAppearance: "bg-[#04737d]/10 text-[#035057]",
  },
  {
    value: "volunteers",
    tag: 27,
    label: "Здрави доброволци",
    Icon: HeartIcon,
    appearance: "border-transparent bg-[#fd9300] text-[#202020]",
    hover: "hover:bg-[#ffab33]",
    badgeAppearance: "bg-[#fd9300]/15 text-[#794200]",
  },
];
