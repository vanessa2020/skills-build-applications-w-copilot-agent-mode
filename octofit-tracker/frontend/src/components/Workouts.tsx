import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type WorkoutSuggestion = { title: string; reason?: string };

const loadSuggestions = () =>
  getJson<Record<string, WorkoutSuggestion[]>>(
    `/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`,
  );

export default function Workouts() {
  return (
    <CapabilityCard<WorkoutSuggestion>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      loadData={loadSuggestions}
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
