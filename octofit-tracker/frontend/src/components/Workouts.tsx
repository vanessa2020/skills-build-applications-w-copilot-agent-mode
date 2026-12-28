import { CapabilityCard } from './CapabilityCard.js';

type WorkoutSuggestion = { title: string; reason?: string };

export default function Workouts() {
  return (
    <CapabilityCard<WorkoutSuggestion>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      endpoint={`/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`}
      dataKey="suggestions"
      emptyMessage="No workout suggestions yet."
      renderItem={(workout, index) => (
        <li className="list-group-item" key={`${workout.title}-${index}`}>
          <strong>{workout.title}</strong>{workout.reason ? ` - ${workout.reason}` : ''}
        </li>
      )}
    />
  );
}
