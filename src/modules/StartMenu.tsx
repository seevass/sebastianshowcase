import { useState } from "react";
import { Text } from "@mantine/core";
import {
  IconBrandFigma,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandSpotify,
  IconBrandUnity,
  IconBrandVscode,
  IconFileText,
  IconFolder,
  IconHeart,
  IconHistory,
  IconMail,
  IconPlayerPlay,
  IconPower,
  IconPrinter,
  IconRefresh,
  IconSearch,
  IconTerminal2,
} from "@tabler/icons-react";
import { images } from "../helpers/images";
import { passionItems, projectItems } from "../helpers/projects";
import type { Project } from "../helpers/projects";
import MenuItem from "./MenuItem";
import ShutdownScreen from "./ShutdownScreen";
import { useProject } from "./ProjectContext";
import "./StartMenu.css";

const BASE_PATH = "/sebastianshowcase";

const LINKS = {
  resume: `${BASE_PATH}/resume.pdf`,
  linkedin: "https://www.linkedin.com/in/cruzseabass/",
  github: "https://github.com/seevass",
  email: "mailto:cruzseabass@gmail.com",
  spotify: "https://open.spotify.com/user/1ky3gmg2z5m0067sbmh0zbxhx",
};

const SKILLS = [
  { icon: IconBrandGithub, label: "GitHub Desktop" },
  { icon: IconBrandFigma, label: "Figma" },
  { icon: IconBrandUnity, label: "Unity" },
  { icon: IconBrandVscode, label: "VS Code" },
  { icon: IconTerminal2, label: "Terminal" },
];

function StartMenu({ onClose }: { onClose: () => void }) {
  const { selectedId, setSelectedId } = useProject();
  const [recentOpen, setRecentOpen] = useState(false);
  const [shutDown, setShutDown] = useState(false);

  // picks a random project from a list, never the one already showing
  const pickRandom = (items: Project[]) => {
    const choices = items.filter((p) => p.id !== selectedId);
    const pick = choices[Math.floor(Math.random() * choices.length)];
    if (pick) setSelectedId(pick.id);
    onClose();
  };

  const restart = () => {
    window.location.reload();
  };

  const wake = () => {
    setShutDown(false);
    onClose();
  };

  return (
    <div className="start-menu">
      <div className="start-menu-header">
        <img className="start-menu-avatar" src={images.profilePic} alt="" />
        <Text className="start-menu-name" fz="lg">
          Sebastian Cruz
        </Text>
      </div>

      <div className="start-menu-body">
        <div className="start-menu-left">
          {SKILLS.map((s) => (
            <MenuItem key={s.label} icon={s.icon} label={s.label} />
          ))}

          <div className="start-menu-divider" />
          <MenuItem
            icon={IconBrandSpotify}
            label="Spotify"
            href={LINKS.spotify}
            onClick={onClose}
          />

          <div className="start-menu-spacer" />
          <div className="start-menu-divider" />
          <MenuItem caret label="All Programs" />
        </div>

        <div className="start-menu-right">
          <MenuItem
            icon={IconFolder}
            label="My Projects"
            onClick={() => pickRandom(projectItems)}
            textProps={{ fw: 700 }}
          />
          <MenuItem
            icon={IconHeart}
            label="My Passions"
            onClick={() => pickRandom(passionItems)}
            textProps={{ fw: 700 }}
          />
          <MenuItem
            icon={IconFileText}
            label="My Resume"
            href={LINKS.resume}
            onClick={onClose}
            textProps={{ fw: 700 }}
          />
          <MenuItem
            icon={IconBrandLinkedin}
            label="My LinkedIn"
            href={LINKS.linkedin}
            onClick={onClose}
            textProps={{ fw: 700 }}
          />
          <MenuItem
            caret
            icon={IconHistory}
            label="Recent Projects"
            textProps={{ fw: 700 }}
            onClick={() => setRecentOpen((open) => !open)}
          />

          <div className="start-menu-divider" />
          <MenuItem
            icon={IconBrandGithub}
            label="GitHub"
            href={LINKS.github}
            onClick={onClose}
          />
          <MenuItem icon={IconPrinter} label="Printers and Faxes" />

          <div className="start-menu-divider" />
          <MenuItem
            icon={IconMail}
            label="Contact Support"
            href={LINKS.email}
            onClick={onClose}
          />
          <MenuItem icon={IconSearch} label="Search" />
          <MenuItem icon={IconPlayerPlay} label="Run..." />
        </div>

        {recentOpen && (
          <div className="start-menu-flyout">
            {projectItems.map((p) => (
              <MenuItem
                key={p.id}
                icon={IconFolder}
                label={p.name}
                iconSize={20}
                href={p.url}
                onClick={onClose}
                textProps={{ fz: "sm" }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="start-menu-footer">
        <button type="button" className="start-menu-action" onClick={restart}>
          <IconRefresh
            size={16}
            className="start-menu-restart start-menu-icon"
          />
          <Text component="span">Restart</Text>
        </button>
        <button
          type="button"
          className="start-menu-action"
          onClick={() => setShutDown(true)}
        >
          <IconPower
            size={16}
            className="start-menu-shutdown start-menu-icon"
          />
          <Text component="span">Shut down</Text>
        </button>
      </div>

      {shutDown && <ShutdownScreen onWake={wake} />}
    </div>
  );
}

export default StartMenu;
