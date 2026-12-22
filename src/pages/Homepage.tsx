import { AppShell, Box, Burger, Image, Space } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import "./Homepage.css";
import { images } from "../helpers/images";

import Taskbar from "../modules/Taskbar";
import Window from "../modules/Window";
import { ProjectProvider } from "../modules/ProjectContext";
import ActivityWindows from "../modules/ActivityWindows";
import HomeAbout from "../modules/HomeAbout";
import WatchPage from "../modules/WatchPage";

import { useIsDesktop } from "../theme";
import LinkList from "../modules/LinkList";

const ASIDE_MIN = 300;
const ASIDE_MAX = 400;
const ASIDE_SHARE = 35;
const BURGER_SPACE = 64;

function Homepage() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const isDesktop = useIsDesktop();

  return (
    <ProjectProvider>
      <AppShell
        layout="default"
        header={{ height: 0 }}
        footer={{ height: { base: 0, lg: 40 } }}
        navbar={{
          width: 350,
          breakpoint: "lg",
          collapsed: { mobile: !opened },
        }}
        aside={{
          width: {
            base: `clamp(${ASIDE_MIN}px, ${ASIDE_SHARE}vw, ${ASIDE_MAX}px)`,
            lg: 350,
          },
          breakpoint: "sm",
          collapsed: { mobile: true },
        }}
        withBorder={false}
      >
        <Burger
          opened={opened}
          onClick={toggle}
          hiddenFrom="lg"
          pos="fixed"
          top="var(--ui-header-pad)"
          left="var(--ui-header-pad)"
          style={{ zIndex: 300 }}
        />

        {opened && !isDesktop && (
          <button
            type="button"
            onClick={close}
            aria-label="Close navigation"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99,
              border: 0,
              padding: 0,
              background: "rgba(0, 0, 0, 0.35)",
              cursor: "pointer",
            }}
          />
        )}

        <AppShell.Navbar
          className="navBar"
          p="sm"
          style={{ display: "flex", flexDirection: "column" }}
        >
          <Box hiddenFrom="lg" h={BURGER_SPACE} />

          <Window
            title="namecard.txt"
            scroll={false}
            minWidth={!isDesktop ? "290px" : "100%"}
            minHeight="110px"
            maxHeight={isDesktop ? undefined : "500px"}
            bg="var(--main-blue-color)"
            style={isDesktop ? { flex: 1, resize: "none" } : undefined}
          >
            <Box p="sm">
              <HomeAbout />
            </Box>
          </Window>

          {isDesktop && (
            <Box pt="md" style={{ flexShrink: 0 }}>
              <ActivityWindows />
            </Box>
          )}

          {!isDesktop && (
            <Box pt="md">
              <Window
                title="links-explorer.exe"
                width="100%"
                bg="var(--main-white-color)"
                style={{ resize: "none" }}
              >
                <LinkList
                  address="P:\Links"
                  toolbarColor="var(--main-blue-color)"
                />
              </Window>
            </Box>
          )}
        </AppShell.Navbar>

        <AppShell.Main className="main">
          <Box p="sm" pt={{ base: 128, lg: "sm" }}>
            <Box hiddenFrom="lg" h={BURGER_SPACE} />
            <Window
              title="browser-explorer.exe"
              width="100%"
              minWidth="310px"
              minHeight="395px"
              bg="var(--main-white-color)"
              scroll={!isDesktop}
              style={{
                maxHeight: isDesktop ? "calc(100dvh - 56px)" : "70dvh",
              }}
            >
              <WatchPage />
            </Window>

            {!isDesktop && (
              <>
                <Space h="sm" />
                <ActivityWindows />
              </>
            )}
          </Box>
        </AppShell.Main>

        <AppShell.Aside
          visibleFrom="sm"
          className="aside"
          p="sm"
          style={{ zIndex: 98 }}
        >
          <Box hiddenFrom="lg" h={BURGER_SPACE} />

          <Window
            title="tattoo.gif"
            width="100%"
            height="100%"
            scroll={false}
            bg="var(--main-white-color)"
          >
            <Image
              src={images.tattoovertical}
              alt=""
              w={{ base: "100%", lg: 325 }}
              h="auto"
              maw="none"
            />
          </Window>
        </AppShell.Aside>

        <AppShell.Footer className="footer">
          {isDesktop && (
            <Box h="100%">
              <Taskbar />
            </Box>
          )}
        </AppShell.Footer>
      </AppShell>
    </ProjectProvider>
  );
}

export default Homepage;
