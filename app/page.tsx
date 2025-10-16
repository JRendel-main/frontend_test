"use client";

import styles from "./page.module.css";

import Gallery from "./gallery";
import axios from "axios";
import { useEffect, useState, useMemo } from "react";
import { User } from "./types/user";

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://dummyjson.com/users").then((response) => {
      setUsers(response.data.users);
      setLoading(false);
    });
  }, []);

  const usersList = useMemo(() => {
    return users;
  }, [users]);


  
  return (
    <main className={styles.main}>
      {loading ? (
        <div>Loading users...</div>
      ) : (
        <Gallery users={usersList} />
      )}
    </main>
  );
}
