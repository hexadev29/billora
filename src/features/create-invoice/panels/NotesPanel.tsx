import Panel from "../components/Panel";
import { labelBase, textareaBase } from "../components/formStyles";

type Props = {
  notes: string;
  onNotesChange: (value: string) => void;
  internalNotes: string;
  onInternalNotesChange: (value: string) => void;
};

export default function NotesPanel({ notes, onNotesChange, internalNotes, onInternalNotesChange }: Props) {
  return (
    <Panel>
      <div className="text-lg font-semibold text-white mb-4">Notes</div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className={labelBase}>Customer Notes (Printed)</div>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            className={textareaBase + " min-h-30"}
            placeholder="Thank you for your business. Payment due within 14 days."
          />
        </div>

        <div className="space-y-2">
          <div className={labelBase}>Internal Notes (Not Printed)</div>
          <textarea
            value={internalNotes}
            onChange={(e) => onInternalNotesChange(e.target.value)}
            className={textareaBase + " min-h-30"}
            placeholder="Private notes for staff..."
          />
        </div>
      </div>
    </Panel>
  );
}
