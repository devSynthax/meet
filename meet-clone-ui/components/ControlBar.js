import styles from "./ControlBar.module.css";

export default function ControlBar({
    mic, cam, share,
    toggleMic, toggleCam, toggleShare,
    toggleChat, toggleParticipants
}) {

    return (
        <div className={styles.bar}>
            <button onClick={toggleMic}>
                {mic ? "Mute" : "Unmute"}
            </button>
            <button onClick={toggleCam}>
                {cam ? "Camera Off" : "Camera On"}
            </button>
            <button onClick={toggleShare}>
                {share ? "Stop Share" : "Share Screen"}
            </button>
            <button onClick={toggleChat}>
                Chat
            </button>
            <button onClick={toggleParticipants}>
                Participants
            </button>
        </div>

    )
}