"use client";

import { InputField } from "@/components/input-field";
import { FullUser } from "@/lib/auth/current-user";
import { UserSchema, UserSchemaType } from "@/lib/schema/user";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid2";
import { Controller, useForm } from "react-hook-form";

type Props = {
  user: FullUser;
  isPending: boolean;
  onUpdate: (data: UserSchemaType) => Promise<void>;
};

export function PersonalInformationForm({ user, onUpdate, isPending }: Props) {
  const form = useForm<UserSchemaType>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      name: user?.name || undefined,
      email: user?.email || undefined,
    },
  });

  return (
    <Grid
      container
      spacing={2}
      sx={{ pt: 2 }}
      component="form"
      autoComplete="off"
      onSubmit={form.handleSubmit(onUpdate)}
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
              disabled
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

      <Grid size={12} textAlign="right">
        <Button type="submit" variant="contained" disabled={isPending}>
          Save
        </Button>
      </Grid>
    </Grid>
  );
}
