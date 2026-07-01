interface LanguageChartProps {
  languages: Array<{ name: string; percentage: number }>;
}

const widthClass = (percentage: number) => {
  if (percentage >= 70) return 'w-full';
  if (percentage >= 45) return 'w-3/4';
  if (percentage >= 25) return 'w-1/2';
  return 'w-1/4';
};

export default function LanguageChart({ languages }: LanguageChartProps) {
  return (
    <div className="space-y-3">
      {languages.map((language) => (
        <div key={language.name}>
          <div className="mb-1 flex items-center justify-between text-sm text-slate-400">
            <span>{language.name}</span>
            <span>{language.percentage}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-900">
            <div className={`h-full rounded-full bg-slate-400 ${widthClass(language.percentage)}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
