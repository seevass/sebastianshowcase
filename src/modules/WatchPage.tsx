import {
  IconArrowLeft,
  IconArrowRight,
  IconRefresh,
  IconSearch,
} from "@tabler/icons-react";
import { openProject } from "../helpers/projects";
import TvPlayer from "./TvPlayer";
import { useProject } from "./ProjectContext";
import "./WatchPage.css";
import RedactedText from "./RedactedText";
import { Text } from "@mantine/core";
import { images } from "../helpers/images";
import { useMemo, useState } from "react";
import {
  COMMENTS,
  RECOMMENDED,
  randomSubset,
  shuffle,
} from "../helpers/fakeContent";
import { projectItems } from "../helpers/projects";

function WatchPage() {
  const { active, setSelectedId } = useProject();
  const goToRandom = () => {
    const choices = projectItems.filter((p) => p.id !== active?.id);
    const pick = choices[Math.floor(Math.random() * choices.length)];
    if (pick) setSelectedId(pick.id);
  };
  const comments = useMemo(
    () => (active ? randomSubset(COMMENTS, 1) : []),
    [active?.id],
  );
  const related = useMemo(() => shuffle(RECOMMENDED), [active?.id]);

  const BASE_PATH = "/sebastianshowcase";

  const url = active
    ? `http://www.seabass.tv/watch?v=${active.id}`
    : "http://www.seabass.tv/watch?v=select-a-project";

  return (
    <div className="watch">
      <div className="watch-chrome" aria-hidden="true">
        <IconArrowLeft size={16} />
        <IconArrowRight size={16} />
        <IconRefresh size={16} />
        <div className="watch-url">{url}</div>
      </div>

      {/* fake site header: logo + search, not clickable */}
      <div className="watch-header" aria-hidden="true">
        <div className="watch-logo">
          <Text fz="xl">
            <RedactedText from={20} to={100} speed={150} weight={700}>
              Sea
            </RedactedText>
            <span className="watch-logo-block">
              <RedactedText from={20} to={100} speed={150} weight={700}>
                Bass
              </RedactedText>
            </span>
          </Text>
        </div>
        <div className="watch-search">
          <Text>Search</Text>
          <IconSearch size={16} />
        </div>
      </div>

      <div className="watch-body">
        <div className="watch-main">
          <div className="watch-player">
            <TvPlayer />
          </div>
          <Text className="watch-title" fz="xl" fw={700}>
            {active?.name ?? "Choose a Project!"}
          </Text>

          <div className="watch-channel">
            <a className="watch-channel-link" href={`${BASE_PATH}#aboutme`}>
              <img className="watch-avatar" src={images.profilePic} alt="" />
              <Text
                className="watch-channel-name"
                fw={700}
                ff="Franklin Gothic"
                fz="lg"
              >
                Sebastian Cruz
              </Text>
            </a>
            <button
              className="watch-open"
              disabled={!active}
              onClick={() => active && openProject(active)}
            >
              <Text fz="lg" component="span">
                {active ? "Open project" : "Open project"}
              </Text>
            </button>
          </div>
          <div className="watch-description">
            <div>
              {active?.description ??
                "Select a project in the left-side explorer to watch it here!"}
            </div>
            {active && (
              <div className="watch-tags">Tags: {active.tags.join(" ")}</div>
            )}
          </div>
          <div className="watch-comments" aria-hidden="true">
            <Text
              className="watch-comments-title"
              fw={700}
              ff="Franklin Gothic"
              fz="lg"
            >
              {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
            </Text>
            {comments.map((c) => (
              <div key={c.user} className="watch-comment">
                <div
                  className="watch-avatar watch-avatar-sm"
                  style={{ background: c.color }}
                />
                <div className="watch-comment-text">
                  <Text className="watch-comment-user">{c.user}</Text>
                  <Text>{c.text}</Text>
                </div>
              </div>
            ))}
          </div>
        </div>
        <aside className="watch-related">
          {related.slice(0, 10).map((r) => (
            <div
              key={r.title}
              className="watch-rec"
              onClick={goToRandom}
              title="Watch a random project"
            >
              <div
                className="watch-rec-thumb"
                style={{ background: r.color }}
              />
              <div className="watch-rec-text">
                <Text className="watch-rec-title" fw={700}>
                  {r.title}
                </Text>
                <Text className="watch-rec-meta" fz="sm">
                  {r.meta}
                </Text>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}

export default WatchPage;
