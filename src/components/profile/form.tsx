"use client";

import { InputField } from "@/components/input-field";
import { useAppContext } from "@/context/app-context";
import { UserSchema, UserSchemaType } from "@/lib/schema/user";
import { updateUserAction } from "@/server/actions/user";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid2";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";

export function ProfileForm() {
  const router = useRouter();
  const { enqueueNotification, user: currentUser } = useAppContext();
  const [isPending, startTransition] = useTransition();
  const form = useForm<UserSchemaType>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      password: undefined,
      newPassword: undefined,
      name: currentUser?.name || undefined,
      email: currentUser?.email || undefined,
    },
  });

  const onSubmit = (data: UserSchemaType) => {
    startTransition(() => {
      updateUserAction(data)
        .then((res) => {
          if (res.success) {
            router.refresh();
            enqueueNotification({
              message: res.success,
              options: { variant: "success" },
            });
          }
          if (res.error) {
            enqueueNotification({
              message: res.error,
              options: { variant: "error" },
            });
          }
        })
        .catch((error) => {
          console.error(error);
          enqueueNotification({
            message: "An unexpected error occurred",
            options: { variant: "error" },
          });
        });
    });
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{ pt: 2 }}
      component="form"
      autoComplete="off"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Grid size={12}>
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
      </Grid>

      <Grid size={12}>
        <Controller
          name="email"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              name="email"
              type="email"
              label="Email"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.email)}
              helperText={formState.errors.email?.message}
            />
          )}
        />
      </Grid>

      <Grid size={12}>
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
      </Grid>

      <Grid size={12}>
        <Controller
          name="newPassword"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              name="newPassword"
              type="password"
              label="New Password"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.newPassword)}
              helperText={formState.errors.newPassword?.message}
            />
          )}
        />
      </Grid>

      <Grid size={12} textAlign="right">
        <Button type="submit" variant="contained" disabled={isPending}>
          Save
        </Button>
      </Grid>
    </Grid>
  );
}
