import {
  ChevronRight,
  RefreshCw,
  UserMinus,
  UserPen,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { FilledButton } from "@/elements/FilledButton";
import { IconButton } from "@/elements/IconButton";
import { SearchCombobox } from "@/elements/SearchCombobox";
import { useAttendance } from "@/hooks/attendance/useAttendance";
import { useAttendanceMutations } from "@/hooks/attendance/useAttendanceMutations";
import type { Player, Table } from "@/lib/types";
import { CreatePlayerModal } from "./CreatePlayerModal";
import { DeletePlayerModal } from "./DeletePlayerModal";
import { EditPlayerModal } from "./EditPlayerModal";
import { PlayerList } from "./PlayerList";
import { ResetSessionModal } from "./ResetSessionModal";

type ModalType = "create" | "edit" | "delete" | "reset" | null;

type SidebarProps = {
  players: Player[];
  tables: Table[];
};

export function Sidebar({ players, tables }: SidebarProps) {
  const { registeredPlayerIds } = useAttendance();
  const { registerPlayer } = useAttendanceMutations();

  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const unregisteredPlayers = players.filter(
    (player) => !registeredPlayerIds.has(player.id),
  );

  return (
    <>
      <div className="flex">
        <div
          className={twMerge(
            "bg-primary text-secondary",
            "overflow-hidden transition-all duration-500",
            isOpen ? "w-md px-5" : "w-0 px-0",
          )}
        >
          <div className="flex flex-col items-center gap-5 py-10">
            <SearchCombobox<Player>
              emptyMessage="No player(s) found"
              getOptionKey={(player) => player.id}
              getOptionLabel={(player) => player.name}
              inputClassName="w-88 h-10"
              onSelect={registerPlayer}
              options={unregisteredPlayers}
              placeholder="Register a player..."
            />

            <div className="flex gap-15">
              <IconButton
                className="hover:text-positive"
                onClick={() => setActiveModal("create")}
                title="Create Player"
              >
                <UserPlus className="size-6" />
              </IconButton>

              <IconButton
                className="hover:text-neutral"
                onClick={() => setActiveModal("edit")}
                title="Edit Player"
              >
                <UserPen className="size-6" />
              </IconButton>

              <IconButton
                className="hover:text-negative"
                onClick={() => setActiveModal("delete")}
                title="Delete Player"
              >
                <UserMinus className="size-6" />
              </IconButton>

              <IconButton
                className="hover:text-info"
                onClick={() => setActiveModal("reset")}
                title="Reset Session"
              >
                <RefreshCw className="size-6" />
              </IconButton>
            </div>

            <PlayerList players={players} />
          </div>
        </div>

        <FilledButton
          className="bg-primary mt-5 -ml-1 h-20 w-10 rounded-l-none rounded-r-xl"
          onClick={() => setIsOpen((open) => !open)}
        >
          <ChevronRight
            className={twMerge(
              "transition duration-500",
              isOpen ? "rotate-180" : "rotate-0",
            )}
          />
        </FilledButton>
      </div>

      <CreatePlayerModal
        isOpen={activeModal === "create"}
        onClose={() => setActiveModal(null)}
        players={players}
      />

      <EditPlayerModal
        isOpen={activeModal === "edit"}
        onClose={() => setActiveModal(null)}
        players={players}
      />

      <DeletePlayerModal
        isOpen={activeModal === "delete"}
        onClose={() => setActiveModal(null)}
        players={players}
      />

      <ResetSessionModal
        isOpen={activeModal === "reset"}
        onClose={() => setActiveModal(null)}
        tables={tables}
      />
    </>
  );
}
