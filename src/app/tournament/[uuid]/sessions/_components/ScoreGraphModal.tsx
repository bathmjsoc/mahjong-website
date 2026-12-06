import { BarChart } from "@/elements/charts/BarChart";
import { Modal } from "@/elements/Modal";
import { sortPlayersByScore } from "@/lib/scoring";
import type { Player } from "@/lib/types";
import { getOrdinalSuffix } from "@/lib/utils";

type ScoreGraphModalProps = {
  isOpen: boolean;
  players: Player[];
  scores: Record<string, number>;
  title: string;
  onClose: () => void;
};

export function ScoreGraphModal({
  isOpen,
  players,
  scores,
  title,
  onClose,
}: ScoreGraphModalProps) {
  const rankedPlayers = sortPlayersByScore(players, scores);
  const rankedPlayerData = [
    {
      title: "Score",
      data: Object.fromEntries(
        rankedPlayers.map((player, index) => {
          const position = index + 1;
          return [
            `${player.name} [${position}${getOrdinalSuffix(position)}]`,
            scores[player.id] ?? 0,
          ];
        }),
      ),
    },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="scrollbar-thumb-secondary max-h-[90vh] w-5xl scrollbar-thin scrollbar-track-transparent scrollbar-gutter-stable overflow-y-auto">
        <div style={{ height: Math.max(rankedPlayers.length * 16, 400) }}>
          <BarChart data={rankedPlayerData} title={title} />
        </div>
      </div>
    </Modal>
  );
}
