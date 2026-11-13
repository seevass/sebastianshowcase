import { Text, type TextProps } from "@mantine/core";
import { IconCaretRightFilled } from "@tabler/icons-react";
import type { Icon } from "@tabler/icons-react";

const ICON_SIZE = 30;

interface MenuItemProps {
  icon?: Icon;
  label: string;
  caret?: boolean;
  href?: string;
  onClick?: () => void;
  textProps?: TextProps;
  iconColor?: string;
  iconSize?: number;
}

function MenuItem({
  icon: Icon,
  label,
  caret,
  href,
  onClick,
  textProps,
  iconColor,
  iconSize,
}: MenuItemProps) {
  const inert = !href && !onClick;
  const className = ["start-menu-item", inert && "is-inert"]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {Icon && <Icon size={iconSize ?? ICON_SIZE} color={iconColor} />}
      <Text {...textProps} component="span">
        {label}
      </Text>
      {caret && <IconCaretRightFilled size={40} className="start-menu-caret" />}
    </>
  );

  if (href) {
    const newTab = href.startsWith("http") || href.endsWith(".pdf");

    return (
      <a
        className={className}
        href={href}
        target={newTab ? "_blank" : undefined}
        rel={newTab ? "noopener noreferrer" : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick}>
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}

export function Divider() {
  return <div className="start-menu-divider" />;
}

export default MenuItem;
