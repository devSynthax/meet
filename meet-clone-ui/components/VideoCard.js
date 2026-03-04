import { useEffect, useRef } from "react";
import styles from "./VideoCard.module.css";

export default function VideoCard({ user, screen, stream }) {

  const videoRef = useRef(null);

  useEffect(() => {

    if (screen && stream) {
      videoRef.current.srcObject = stream;
      return;
    }

    if (!user.cam && !user.mic) {
      if (videoRef.current) videoRef.current.srcObject = null;
      return;
    }

    async function getMedia() {

      try {

        const media = await navigator.mediaDevices.getUserMedia({
          video: user.cam,
          audio: user.mic
        });

        if (videoRef.current) {
          videoRef.current.srcObject = media;
        }

      } catch (err) {
        console.error("Media error", err);
      }
    }

    getMedia();

  }, [user?.cam, user?.mic, screen, stream]);

  return (
    <div className={styles.card}>

      {screen && (
        <div className={styles.presenting}>
          Presenting Screen
        </div>
      )}

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted={user?.self ? false : !user?.mic}
        className={styles.video}
        style={{ display: user?.cam || screen ? "block" : "none" }}
      />

      {!user?.cam && !screen && (
        <div className={styles.avatar}>
          {user.name[0]}
        </div>
      )}

      <div className={styles.info}>
        <span>{user.name}</span>
        <span>{user.mic ? "🎤" : "🔇"}</span>
      </div>

    </div>
  );
}