import { AiFillAppstore } from "react-icons/ai";
import { RiUserLocationFill } from "react-icons/ri";
import { IoSettings } from "react-icons/io5";
import { FaPhoneVolume } from "react-icons/fa6";
import { IoChatbubbleEllipsesSharp } from "react-icons/io5";
import { MdManageAccounts } from "react-icons/md";
import { FaWallet } from "react-icons/fa";
import { MdInsertChart } from "react-icons/md";
import { IoIosListBox } from "react-icons/io";
import { IoTimeSharp } from "react-icons/io5";

const menu = [
  {
    heading: "Dashboard",
    icon: () => <AiFillAppstore />,
    rootPath: "/",
    submenu: [],
  },
  {
    heading: "Bookings",
    icon: () => <RiUserLocationFill />,
    rootPath: "/bookings",
    submenu: [],
  },
  {
    heading: "History",
    icon: () => <IoTimeSharp />,
    rootPath: "/history",
    submenu: [],
  },
  {
    heading: "Inventory",
    icon: () => <IoIosListBox />,
    rootPath: "/inventory",
    submenu: [
      {
        label: "Fleet",
        path: "/inventory/fleet",
      },
      {
        label: "Driver",
        path: "/inventory/driver",
      },
      {
        label: "Vendor",
        path: "/inventory/vendor",
      },
    ],
  },
  {
    heading: "Stats",
    icon: () => <MdInsertChart />,
    rootPath: "/stats",
    submenu: [],
  },
  {
    heading: "Payment",
    icon: () => <FaWallet />,
    rootPath: "/payments",
    submenu: [],
  },
  {
    heading: "Management",
    icon: () => <MdManageAccounts />,
    rootPath: "/management",
    submenu: [
      {
        label: "Dashboard",
        path: "/management",
      },
      {
        label: "Approved",
        path: "/management/approved",
      },
      {
        label: "Pending",
        path: "/management/pending",
      },
    ],
  },
  {
    heading: "Settings",
    icon: () => <IoSettings />,
    rootPath: "/settings",
    submenu: [],
  },
  {
    heading: "Support/Help",
    icon: () => <FaPhoneVolume />,
    rootPath: "/help",
    submenu: [],
  },
  {
    heading: "Chat",
    icon: () => <IoChatbubbleEllipsesSharp />,
    rootPath: "/chat",
    submenu: [],
  },
];

export { menu };
