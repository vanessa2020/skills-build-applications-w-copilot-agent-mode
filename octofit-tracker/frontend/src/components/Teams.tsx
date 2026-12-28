import { CapabilityCard } from './CapabilityCard.js';

type Team = { name: string; mascot?: string; members?: string[] };

export default function Teams() {
  return (
    <CapabilityCard<Team>
      title="Teams"
      description="Manage teams and members."
      endpoint="/api/teams"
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
