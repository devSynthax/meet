"use client";

import styles from "./TopBar.module.css";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function TopBar({ roomId, leave }) {
    const router = useRouter();

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            toast.success("Link copied!");
        } catch {
            toast.error("Failed to copy");
        }
    };

    return (
        <div className={styles.top}>
            <div>Room: {roomId}</div>
            <div>
                <button onClick={copy}>Copy</button>
                <button onClick={leave}>Leave</button>
            </div>
        </div>
    );
}