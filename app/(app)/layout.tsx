"use client";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import React from "react";
import AuthPage from "./auth/page";

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <main>
        <Unauthenticated>
          <AuthPage />
        </Unauthenticated>
        <Authenticated>{children}</Authenticated>
        <AuthLoading>Loading...</AuthLoading>
      </main>
    </div>
  );
};

export default AppLayout;
