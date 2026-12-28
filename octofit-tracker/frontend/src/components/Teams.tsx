import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Team = { name: string; mascot?: string; members?: string[] };

const loadTeams = () => getJson<Record<string, Team[]>>('/api/teams');

export default function Teams() {
  return (
    <CapabilityCard<Team>
      title="Teams"
      description="Manage teams and members."
      loadData={loadTeams}
      dataKey="teams"
      emptyMessage="No teams yet."
      renderItem={(team, index) => (
        <li className="list-group-item" key={`${team.name}-${index}`}>
          {team.name}{team.mascot ? ` - ${team.mascot}` : ''} ({team.members?.length ?? 0} members)
        </li>
      )}
    />
  );
}
