// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import styles from "./page.module.css";

// export default function Home() {
//   const [roomCode, setRoomCode] = useState("");
//   const router = useRouter();

//   const createRoom = () => {
//     const id = Math.random().toString(36).substring(2, 8);
//     router.push(`/room/${id}`);
//   };

//   const joinRoom = () => {
//     if (roomCode.trim()) {
//       router.push(`/room/${roomCode}`);
//     }
//   };

//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>Meet Clone</h1>

//       <input
//         className={styles.input}
//         placeholder="Enter Email"
//         value={roomCode}
//         onChange={(e) => setRoomCode(e.target.value)}
//       />
//       <input
//         className={styles.input}
//         placeholder="Enter room code"
//         value={roomCode}
//         onChange={(e) => setRoomCode(e.target.value)}
//       />

//       <div className={styles.buttons}>
//         <button onClick={createRoom}>Create Room</button>
//         <button onClick={joinRoom}>Join Room</button>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export default function Home() {
  const router = useRouter();
  const [roomCode, setRoomCode] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [router]);

  const createRoom = () => {
    const id = Math.random().toString(36).substring(2, 8);
    router.push(`/room/${id}`);
  };

  const joinRoom = () => {
    if (roomCode.trim()) {
      router.push(`/room/${roomCode}`);
    }
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    router.push("/login");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Meet Clone</h1>

      <input
        className={styles.input}
        placeholder="Enter Email"
        value={username}
        disabled
      />

      <input
        className={styles.input}
        placeholder="Enter room code"
        value={roomCode}
        onChange={(e) => setRoomCode(e.target.value)}
      />

      <div className={styles.buttons}>
        <button onClick={createRoom}>Create Room</button>
        <button onClick={joinRoom}>Join Room</button>
        <button onClick={logout} style={{ width: "100%", backgroundColor: "red", color: "white", display: "block" }}>
          Logout
        </button>
      </div>
    </div>
  );
}