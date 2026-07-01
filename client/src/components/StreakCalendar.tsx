interface StreakCalendarProps {
  activity: Array<{ date: string; count: number }>;
}

const colorClass = (count: number) => {
  if (count === 0) return 'bg-slate-900';
  if (count <= 2) return 'bg-slate-800';
  if (count <= 4) return 'bg-slate-700';
  return 'bg-slate-500';
};

export default function StreakCalendar({ activity }: StreakCalendarProps) {
  return (
    <div className="overflow-x-auto">
      <div className="grid grid-cols-52 gap-1">
        {activity.map((day) => (
          <div
            key={day.date}
            title={`${day.count} commits on ${day.date}`}
            className={`h-3 w-3 rounded-sm ${colorClass(day.count)}`}
          />
        ))}
      </div>
    </div>
  );
}
