import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Activity = { type: string; minutes: number; points: number };

const loadActivities = () => getJson<Record<string, Activity[]>>('/api/activities');

export default function Activities() {
  return (
    <CapabilityCard<Activity>
      title="Activities"
      description="Track student activity minutes and points."
      loadData={loadActivities}
      dataKey="activities"
      emptyMessage="No activities yet."
      renderItem={(activity, index) => (
        <li className="list-group-item" key={`${activity.type}-${index}`}>
          {activity.type} - {activity.minutes} minutes - {activity.points} points
        </li>
      )}
    />
  );
}
