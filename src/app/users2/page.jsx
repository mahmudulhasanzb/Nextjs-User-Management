// const usersPromise = fetch('http://localhost:3000/users').then(res => res.json())

import UsersList from "@/components/UsersList";
import { Suspense } from "react";

const getUsers = async () => {
  const res = await fetch('http://localhost:8000/users');
  return res.json();
};

const UsersPage2 = () => {
  const usersPromise = getUsers();
  return (
    <div>
      <h2>Users2: With susspense</h2>
      <Suspense fallback={<div>loading......</div>}>
      <UsersList usersPromise={usersPromise}></UsersList>
      </Suspense>
    </div>
  );
};

export default UsersPage2;
