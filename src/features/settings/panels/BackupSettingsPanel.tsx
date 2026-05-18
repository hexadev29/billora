import { Database } from "lucide-react";
import SettingsCard from "../components/SettingsCard";
import SettingsToggle from "../components/SettingsToggle";
import SettingsSelect from "../components/SettingsSelect";

interface Option {
  label: string;
  value: string;
}

interface BackupSettingsPanelProps {
  autoBackupEnabled: boolean;
  onAutoBackupChange: (value: boolean) => void;
  backupFrequency: string;
  onBackupFrequencyChange: (value: string) => void;
  retentionPeriod: string;
  onRetentionPeriodChange: (value: string) => void;
  backupFrequencyOptions: Option[];
  retentionOptions: Option[];
  onDownloadBackup: () => void;
  onBackupNow: () => void;
  lastBackupLabel: string;
}

export default function BackupSettingsPanel({
  autoBackupEnabled,
  onAutoBackupChange,
  backupFrequency,
  onBackupFrequencyChange,
  retentionPeriod,
  onRetentionPeriodChange,
  backupFrequencyOptions,
  retentionOptions,
  onDownloadBackup,
  onBackupNow,
  lastBackupLabel,
}: BackupSettingsPanelProps) {
  return (
    <SettingsCard
      title="Backup Settings"
      icon={<Database size={18} className="text-blue-500" />}
    >
      <SettingsToggle
        label="Auto Backup"
        description="Daily automatic backup at 2:00 AM"
        enabled={autoBackupEnabled}
        onChange={onAutoBackupChange}
      />

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="text-sm text-white/60">Backup Frequency</div>
          <SettingsSelect
            options={backupFrequencyOptions}
            value={backupFrequency}
            onChange={onBackupFrequencyChange}
          />
        </div>

        <div className="space-y-2">
          <div className="text-sm text-white/60">Retention Period</div>
          <SettingsSelect
            options={retentionOptions}
            value={retentionPeriod}
            onChange={onRetentionPeriodChange}
          />
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onDownloadBackup}
          className="flex-1 bg-white/5 py-3 rounded-xl hover:bg-white/10"
        >
          Download Backup
        </button>
        <button
          onClick={onBackupNow}
          className="cursor-pointer flex-1 bg-white/90 text-black hover:bg-white/50 transition-all duration-200 py-3 rounded-xl"
        >
          Backup Now
        </button>
      </div>

      <div className="bg-green-500/10 text-green-400 text-sm px-4 py-3 rounded-xl">
        {lastBackupLabel}
      </div>
    </SettingsCard>
  );
}
