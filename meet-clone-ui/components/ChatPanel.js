"use client";

import { useState } from "react";
import styles from "./ChatPanel.module.css";

export default function ChatPanel() {

    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");

    const send = () => {
        if (!text) return
        setMessages([...messages, { text, self: true }])
        setText("")
    }

    return (
        <div className={styles.panel}>
            <div className={styles.messages}>
                {messages.map((m, i) => (
                    <div key={i} className={m.self ? styles.self : styles.msg}>
                        {m.text}
                    </div>
                ))}
            </div>

            <div className={styles.inputArea}>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type message"
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            send();
                        }
                    }}
                />
                <button onClick={send}>Send</button>
            </div>
        </div>
    )

}