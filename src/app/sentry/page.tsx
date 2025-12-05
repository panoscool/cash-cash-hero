"use client";

import { Button } from "@mui/material";

export default function SentryPage() {
    const handleTestError = () => {
            throw new Error("Test error for Sentry");
    }
    
    return (
        <Button onClick={handleTestError}>Throw Error</Button>
    )
}