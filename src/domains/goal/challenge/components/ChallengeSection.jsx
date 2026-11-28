export default function ChallengeSection({ title, list }) {
  if (!list || list.length === 0) return null;

  return (
    <div className="challenge-section">
      <h5>{title}</h5>
      {list.map((challenge) => (
        <div key={challenge.id} className="challenge-card">
          <div className="title">{challenge.title}</div>
          <div className="tag">{challenge.participationType}</div>
          {challenge.hostJoinedStatus === "HOST_NOT_JOINED" && (
            <div className="badge badge-warning">내가 참가하면 개설 완료</div>
          )}
        </div>
      ))}
    </div>
  );
}