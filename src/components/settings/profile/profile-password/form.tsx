"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Grid } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "@/components/form-fields/input-field";
import { useAppContext } from "@/context/app-context";
import { PasswordSchema, type PasswordSchemaType } from "@/lib/schema/user";

type Props = {
  isPending: boolean;
  onUpdate: (data: PasswordSchemaType) => Promise<void>;
};

export function PasswordForm({ onUpdate, isPending }: Props) {
  const { user: currentUser } = useAppContext();
  const form = useForm<PasswordSchemaType>({
    resolver: zodResolver(PasswordSchema),
    defaultValues: {
      password: "",
      newPassword: "",
      confirmPassword: "",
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
      {currentUser.needs_pwd && (
        <Grid size={12}>
          <Controller
            name="password"
            control={form.control}
            render={({ field: { onChange, value }, formState }) => (
              <InputField
                type="password"
                name="password"
                label="Current password"
                value={value}
                onChange={onChange}
                error={Boolean(formState.errors.password)}
                helperText={formState.errors.password?.message}
              />
            )}
          />
        </Grid>
      )}

      <Grid size={12}>
        <Controller
          name="newPassword"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              type="password"
              name="newPassword"
              label="New password"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.newPassword)}
              helperText={formState.errors.newPassword?.message}
            />
          )}
        />
      </Grid>

      <Grid size={12}>
        <Controller
          name="confirmPassword"
          control={form.control}
          render={({ field: { onChange, value }, formState }) => (
            <InputField
              type="password"
              name="confirmPassword"
              label="Confirm password"
              value={value}
              onChange={onChange}
              error={Boolean(formState.errors.confirmPassword)}
              helperText={formState.errors.confirmPassword?.message}
            />
          )}
        />
      </Grid>

      <Grid size={12} textAlign="right">
        <Button type="submit" variant="contained" loading={isPending}>
          Save
        </Button>
      </Grid>
    </Grid>
  );
}
