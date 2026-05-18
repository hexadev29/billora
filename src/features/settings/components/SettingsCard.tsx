import React from "react";

interface Props {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export default function SettingsCard({
  title,
  icon,
  children,
  action,
}: Props) {
  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 space-y-6 hover:border-white/10 transition-all duration-200">
      
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="text-blue-500">
              {icon}
            </div>
          )}
          <h2 className="font-semibold text-lg">{title}</h2>
        </div>
        {action}
      </div>

      {children}
    </div>
  );
}