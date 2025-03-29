"use client";

import { InputField } from "@/components/input-field";
import { useAppContext } from "@/context/app-context";
import { FullUser } from "@/lib/auth/current-user";
import { GroupMemberSchemaType, GroupMembersSchema } from "@/lib/schema/group";
import { EGroupType, TGroupExtended } from "@/lib/types/group";
import { validateTotalPercentage } from "@/lib/utils/validate-percentage";
import { addOrUpdateGroupMembersAction } from "@/server/actions/group";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseRounded } from "@mui/icons-material";
import { Alert, Box, Button, IconButton, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { styled } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { mutate } from "swr";
import { PercentageFeedback } from "./percentage-feedback";

const GridContainer = styled(Grid)(({ theme }) => ({
  alignItems: "center",
  padding: theme.spacing(2),
  marginBlock: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
}));

const NonEditableField = styled(Typography)(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  padding: theme.spacing(1),
  color: theme.palette.text.secondary,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
}));

const getInitValues = (user: FullUser | undefined) => ({
  name: user?.name || "",
  email: user?.email || "",
  user_id: user?.id || "",
  expense_split_percentage: 100,
});

export function MembersForm({ group }: { group: TGroupExtended }) {
  const router = useRouter();
  const { enqueueNotification, user: currentUser } = useAppContext();
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(GroupMembersSchema),
    defaultValues: {
      members: group?.members ? group.members : [getInitValues(currentUser ?? undefined)],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "members",
  });

  const addMember = () => {
    append({
      name: "",
      email: "",
      user_id: "",
      expense_split_percentage: 0,
    });
  };

  const onSubmit = (data: { members: GroupMemberSchemaType[] }) => {
    startTransition(() => {
      addOrUpdateGroupMembersAction(group.id, data.members)
        .then((data) => {
          if (data.success) {
            mutate(`/api/groups`);
            router.push("/settings/groups");

            enqueueNotification({
              message: "Members updated successfully",
              options: { variant: "success" },
            });
          }
          if (data.error) {
            enqueueNotification({
              message: data.error,
              options: { variant: "error" },
            });
          }
        })
        .catch((error) => {
          console.error(error);
          enqueueNotification({
            message: "An error occurred, please try again",
            options: { variant: "error" },
          });
        });
    });
  };

  const getValue = (index: number, name: keyof GroupMemberSchemaType) => {
    const values = form.getValues(`members.${index}`);

    return values[name];
  };

  const isGroupOwner = (index: number) => getValue(index, "user_id") === group?.user_id;

  const watchedMembers = form.watch("members");

  return (
    <Box>
      {group?.type === EGroupType.Personal && (
        <Alert severity="warning" sx={{ mb: 4 }}>
          Change the group type to shared so other members can access it.
        </Alert>
      )}

      <form autoComplete="off" onSubmit={form.handleSubmit(onSubmit)}>
        {fields.map((member, index) => (
          <GridContainer container spacing={1} key={`${index}-${member.id}`}>
            <Grid size={{ xs: 12, md: 3 }}>
              <NonEditableField>{getValue(index, "name") || "-"}</NonEditableField>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              {!!getValue(index, "user_id") ? (
                <NonEditableField>{getValue(index, "email")}</NonEditableField>
              ) : (
                <Controller
                  control={form.control}
                  name={`members.${index}.email`}
                  render={({ field: { onChange, value } }) => (
                    <InputField value={value} onChange={onChange} placeholder="Email" />
                  )}
                />
              )}
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Controller
                control={form.control}
                name={`members.${index}.expense_split_percentage`}
                render={({ field: { onChange, value } }) => (
                  <InputField
                    type="number"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 1 }}>
              <IconButton
                type="button"
                onClick={() => remove(index)}
                disabled={isPending || isGroupOwner(index)}
              >
                <CloseRounded />
              </IconButton>
            </Grid>
          </GridContainer>
        ))}

        <PercentageFeedback members={watchedMembers} />

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
          <Button type="button" variant="outlined" disabled={isPending} onClick={addMember}>
            Add
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={!validateTotalPercentage(watchedMembers).isValid || isPending}
          >
            Save
          </Button>
        </Box>
      </form>
    </Box>
  );
}
