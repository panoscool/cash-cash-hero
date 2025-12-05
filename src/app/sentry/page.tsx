"use client";

import { Button } from "@mui/material";

export default function SentryPage() {
    const handleTestError = () => {
        try {
            throw new Error("Test error for Sentry");
        } catch (error) {
            console.error(error);
        }
    }
    
    return (
        <Button onClick={handleTestError}>Throw Error</Button>
    )
}