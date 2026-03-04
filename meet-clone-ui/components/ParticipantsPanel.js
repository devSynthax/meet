import styles from "./ParticipantsPanel.module.css";

export default function ParticipantsPanel({ participants }) {

    return (
        <div className={styles.panel}>
            <h3>Participants ({participants.length})</h3>
            {participants.map(p => (
                <div key={p.id} className={styles.user}>
                    <span>{p.name}</span>
                    <span>{p.mic ? "🎤" : "🔇"}</span>
                    <span>{p.cam ? "📷" : "❌"}</span>
                </div>
            ))}

        </div>

    )

}