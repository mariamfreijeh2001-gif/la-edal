"use client";
import { useEffect } from "react";
import { ErrorState } from "@/components/ui/States";
import { Button } from "@/components/ui/Button";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(JSON.stringify({ level: "error", event: "admin.error", message: error.message, digest: error.digest })); }, [error]);
  return (
    <div className="p-10">
      <ErrorState title="Something went wrong." hint={error.digest ? `Reference ${error.digest}` : error.message} action={<Button variant="outline" onClick={reset}>Try again</Button>} />
    </div>
  );
}
