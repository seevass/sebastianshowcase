import type { ReactNode } from "react";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileText,
  IconMail,
  IconUser,
} from "@tabler/icons-react";
import { Space, Text } from "@mantine/core";
import "./ActivityList.css";
import "./LinkList.css";

const BASE_PATH = "/sebastianshowcase";
const ICON_SIZE = 40;

interface LinkItem {
  to: string;
  label: string;
  icon: ReactNode;
  isExternal?: boolean;
}

const links: LinkItem[] = [
  { to: "aboutme", label: "About", icon: <IconUser size={ICON_SIZE} /> },
  {
    to: "resume.pdf",
    label: "Resume",
    icon: <IconFileText size={ICON_SIZE} />,
  },
  {
    to: "https://www.linkedin.com/in/cruzseabass/",
    label: "LinkedIn",
    icon: <IconBrandLinkedin size={ICON_SIZE} />,
    isExternal: true,
  },
  {
    to: "https://github.com/seevass",
    label: "GitHub",
    icon: <IconBrandGithub size={ICON_SIZE} />,
    isExternal: true,
  },
  {
    to: "mailto:cruzseabass@gmail.com",
    label: "Contact",
    icon: <IconMail size={ICON_SIZE} />,
  },
];

// same rules as the taskbar: external and mailto as-is, pdf under the base path, the rest as hash links
const hrefFor = ({ to, isExternal }: LinkItem) => {
  if (isExternal || to.startsWith("mailto:")) return to;
  if (to.endsWith(".pdf")) return `${BASE_PATH}/${to}`;
  return `${BASE_PATH}#${to}`;
};

interface LinkListProps {
  address: string; // the text shown in the address bar
  toolbarColor?: string; // optional color for the top bar
}

function LinkList({ address, toolbarColor }: LinkListProps) {
  return (
    <div className="explorer link-list">
      <div className="explorer-toolbar" style={{ background: toolbarColor }} />

      <div className="explorer-address">
        <span>Address</span>
        <span className="explorer-address-path">{address}</span>
      </div>

      <div className="explorer-row explorer-header">
        <span>Name</span>
      </div>

      <nav className="explorer-list link-list-items">
        {links.map((link) => (
          <a
            key={link.label}
            className="explorer-item link-item"
            href={hrefFor(link)}
            target={link.isExternal ? "_blank" : undefined}
            rel={link.isExternal ? "noopener noreferrer" : undefined}
          >
            {link.icon}
            <Text fz={"xl"}>{link.label}</Text>
          </a>
        ))}
      </nav>
      <Space h="sm" />
    </div>
  );
}

export default LinkList;
