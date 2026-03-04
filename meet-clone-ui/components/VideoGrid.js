import VideoCard from "./VideoCard";
import styles from "./VideoGrid.module.css";

export default function VideoGrid({ participants, screenShare }) {
  return (
    <div className={styles.grid}>
      {participants.map((user) => (
        <VideoCard
          key={user.id}
          user={user}
          screenShare={screenShare}
        />
      ))}
    </div>
  );
}