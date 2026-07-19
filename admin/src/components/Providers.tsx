"use client";

import React from "react";
import { NhostProvider } from "@nhost/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import nhost from "@/lib/nhost";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <NhostProvider nhost={nhost}>
      <QueryClientProvider client={queryClient}>
        {children}
        {mounted && (
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: "12px",
                background: "#111111",
                color: "#fff",
                fontSize: "14px",
              },
            }}
          />
        )}
      </QueryClientProvider>
    </NhostProvider>
  );
}
