import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Text } from "@mantine/core";

function ShutdownScreen({ onWake }: { onWake: () => void }) {
  // any key press also wakes the screen
  useEffect(() => {
    window.addEventListener("keydown", onWake);
    return () => window.removeEventListener("keydown", onWake);
  }, [onWake]);

  return createPortal(
    <div
      className="shutdown-screen"
      onMouseDown={(e) => e.stopPropagation()}
      onClick={onWake}
      role="dialog"
      aria-label="Computer is off"
    >
      <Text
        className="shutdown-text"
        fz="xl"
        fw={700}
        c="var(--main-white-color)"
      >
        It is now safe to turn off your computer.
      </Text>
      <Text className="shutdown-hint" fz="sm" c="var(--blended-bg-color)">
        Click anywhere or press a key to turn it back on
      </Text>
    </div>,
    document.body,
  );
}

export default ShutdownScreen;
