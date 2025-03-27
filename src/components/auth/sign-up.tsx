"use client";

// import { registerAction } from "@/server/actions/auth";
import { RegisterSchema, RegisterSchemaType } from "@/lib/schema/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "@/components/input-field";
import { Header } from "./header";
import { Social } from "./social";

export default function SignUp() {
  const [isPending, startTransition] = useTransition();

  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
  });

  const onSubmit = (values: RegisterSchemaType) => {
    console.log("REGISTER", values);
    startTransition(() => {
      //   registerAction(values)
      //     .then((data) => {
      //       if (data?.error) {
      //         console.log("REGISTER_ERROR", data);
      //       }
      //       if (data?.success) {
      //         console.info("REGISTER_SUCCESS", data);
      //       }
      //     })
      //     .catch((err) => {
      //       console.error("AUTH_ERROR", err);
      //     });
    });
  };

  return (
    <Stack noValidate component="form" spacing={2} onSubmit={form.handleSubmit(onSubmit)}>
      <Header label="Sign up" />

      <Social />

      <Controller
        name="name"
        control={form.control}
        render={({ field: { onChange, value }, formState }) => (
          <InputField
            name="name"
            label="Name"
            value={value}
            onChange={onChange}
            error={Boolean(formState.errors.name)}
            helperText={formState.errors.name?.message}
          />
        )}
      />
      <Controller
        name="email"
        control={form.control}
        render={({ field: { onChange, value }, formState }) => (
          <InputField
            name="email"
            label="Email"
            value={value}
            onChange={onChange}
            error={Boolean(formState.errors.email)}
            helperText={formState.errors.email?.message}
          />
        )}
      />
      <Controller
        name="password"
        control={form.control}
        render={({ field: { onChange, value }, formState }) => (
          <InputField
            name="password"
            type="password"
            label="Password"
            value={value}
            onChange={onChange}
            error={Boolean(formState.errors.password)}
            helperText={formState.errors.password?.message}
          />
        )}
      />

      <Button fullWidth type="submit" variant="contained" disabled={isPending}>
        Sign up
      </Button>
      <Typography sx={{ textAlign: "center" }}>
        Already have an account?{" "}
        <Button component={Link} href="/sign-in" sx={{ alignSelf: "center" }}>
          Sign in
        </Button>
      </Typography>
    </Stack>
  );
}
