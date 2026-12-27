import Board from "@/components/board";
import Control from "@/components/control";
import EngineSettings from "@/components/control/engine-settings";
import MovesList from "@/components/control/moves-list";
import ViewControls from "@/components/control/view-controls";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="-mx-4 -mt-4 [container-type:inline-size] md:m-0">
      <div
        className={cn(
          "flex min-h-[calc(100dvh-6rem)] w-full flex-col items-center justify-center gap-2 pb-2",
          "md:min-h-[calc(100dvh-1.5rem)] md:p-2 xl:flex-row",
          "[--board-size:100cqw]",
          "md:[--board-size:min(calc(100cqw_-_1rem),calc(100dvh_-_9.5rem))]",
          "xl:[--board-size:min(calc(100cqw_-_26.5rem),calc(100dvh_-_5.5rem))]",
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
