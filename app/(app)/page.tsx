import Board from "@/components/board";
import Control from "@/components/control";
import EngineSettings from "@/components/control/engine-settings";
import MovesList from "@/components/control/moves-list";
import ViewControls from "@/components/control/view-controls";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="w-full [container-type:inline-size]">
      <div
        className={cn(
          "flex min-h-[calc(100dvh-6rem)] w-full flex-col items-center justify-center gap-2 p-2",
          "md:min-h-[calc(100dvh-1.5rem)] xl:flex-row",
          "[--board-size:min(calc(100cqw_-_1rem),calc(100dvh_-_10rem))]",
          "md:[--board-size:min(calc(100cqw_-_1rem),calc(100dvh_-_6.5rem))]",
          "xl:[--board-size:min(calc(100cqw_-_26.5rem),calc(100dvh_-_2.5rem))]",
        )}
      >
        <Board />
        <Control>
          <EngineSettings />
          <MovesList />
          <ViewControls />
        </Control>
      </div>
    </div>
  );
}
