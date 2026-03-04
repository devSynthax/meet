"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

import VideoGrid from "../../../components/VideoGrid";
import ControlBar from "../../../components/ControlBar";
import TopBar from "../../../components/TopBar";
import ChatPanel from "../../../components/ChatPanel";
import ParticipantsPanel from "../../../components/ParticipantsPanel";

import styles from "./room.module.css";

export default function Room() {
  const { roomId } = useParams();
  const router = useRouter();

  const [participants, setParticipants] = useState([
    { id: 1, name: "You", mic: true, cam: true, self: true },
    { id: 2, name: "Rahul", mic: false, cam: false },
    { id: 3, name: "Anita", mic: false, cam: false },
    { id: 4, name: "John", mic: false, cam: false },
  ]);

  const [share, setShare] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);

  const selfParticipant = participants.find((p) => p.self);

  const toggleMic = () => {
    setParticipants((prev) =>
      prev.map((p) =>
        p.self ? { ...p, mic: !p.mic } : p
      )
    );
  };

  const toggleCam = () => {
    setParticipants((prev) =>
      prev.map((p) =>
        p.self ? { ...p, cam: !p.cam } : p
      )
    );
  };

  const toggleShare = () => setShare((prev) => !prev);
  const toggleChat = () => setShowChat((prev) => !prev);
  const toggleParticipants = () => setShowParticipants((prev) => !prev);

  return (
    <div className={styles.container}>
      <TopBar
        roomId={roomId}
        leave={() => router.push("/")}
      />

      <div className={styles.main}>
        <VideoGrid
          participants={participants}
          screenShare={share}
        />

        {showChat && <ChatPanel />}

        {showParticipants && (
          <ParticipantsPanel participants={participants} />
        )}
      </div>

      <ControlBar
        mic={selfParticipant?.mic}
        cam={selfParticipant?.cam}
        share={share}
        toggleMic={toggleMic}
        toggleCam={toggleCam}
        toggleShare={toggleShare}
        toggleChat={toggleChat}
        toggleParticipants={toggleParticipants}
      />
    </div>
  );
}