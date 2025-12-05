"use client";

import { Button } from "@mui/material";
import * as Sentry from "@sentry/react";

export default function SentryPage() {
    const handleTestError = () => {
        try {
            throw new Error("Test error for Sentry");
        } catch (error) {
            console.error(error);
            Sentry.captureException(error);
        }
    }
    
    return (
        <Button onClick={handleTestError}>Throw Error</Button>
    )
}