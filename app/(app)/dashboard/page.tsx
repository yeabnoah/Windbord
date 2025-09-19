import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import React from "react";

const DashboardPage = () => {
  const userInfo = useQuery(api.users.getUserInfo);
  return (
    <div>
      <div>Dashboard Page</div>
      <div>{userInfo?.displayUsername}</div>
      <div>{userInfo?.email}</div>
      <div>{userInfo?.emailVerified}</div>
      <div>{userInfo?.name}</div>
      <div>{userInfo?.phoneNumber}</div>
      <div>{userInfo?.username}</div>
    </div>
  );
};

export default DashboardPage;
