"use client";

import { InputField } from "@/components/form-fields/input-field";
import { useAppContext } from "@/context/app-context";
import { FullUser } from "@/lib/auth/current-user";
import { GroupMemberSchemaType, GroupMembersSchema } from "@/lib/schema/group";
import { TGroupExtended } from "@/lib/types/group";
import { validateTotalPercentage } from "@/lib/utils/calculations/validate-percentage";
import { addOrUpdateGroupMembersAction } from "@/server/actions/group";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseRounded } from "@mui/icons-material";
import { Alert, Box, Button, Grid, IconButton, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import { useEffect, useMemo, useTransition } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { mutate } from "swr";
import { PercentageFeedback } from "./percentage-feedback";
import { useQs } from "@/hooks/use-qs";
import { hasAccess } from "@/lib/utils/user";
import { handleError } from "@/lib/utils/errors/handle-error";

const GridContainer = styled(Grid)(({ theme }) => ({
  alignItems: "center",
  padding: theme.spacing(2),
  marginBlock: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,

  ...theme.applyStyles("dark", {
    borderColor: theme.palette.grey[700],
  }),
}));

const NonEditableField = styled(Typography)(({ theme }) => ({
  width: "100%",
  padding: theme.spacing(1),
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,

  ...theme.applyStyles("dark", {
    borderColor: theme.palette.grey[700],
  }),
}));

const getInitValues = (user: FullUser, members?: TGroupExtended["members"]) => {
  if (Array.isArray(members) && members.length > 0) {
    return members.map((m) => ({
      ...m,
      expense_split_percentage: String(m.expense_split_percentage),
    }));
  }

  return [
    {
      name: user?.name || "",
      email: user?.email || "",
      user_id: user?.id || "",
      picture: user?.picture || null,
      expense_split_percentage: "100",
    },
  ];
};

export function MembersForm({ group }: { group: TGroupExtended }) {
  const router = useRouter();
  const { qs } = useQs();
  const { user: currentUser } = useAppContext();
  const [isPending, startTransition] = useTransition();

  const members = useMemo(
    () => getInitValues(currentUser, group?.members),
    [currentUser, group?.members]
  );

  const form = useForm({
    resolver: zodResolver(GroupMembersSchema),
    defaultValues: { members },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "members",
  });

  useEffect(() => {
    form.setValue("members", members as [(typeof members)[0]]);
  }, [form, members]);

  const addMember = () => {
    append({
      name: "",
      email: "",
      user_id: "",
      expense_split_percentage: "0",
    });
  };

  const onSubmit = (data: { members: GroupMemberSchemaType[] }) => {
    startTransition(() => {
      addOrUpdateGroupMembersAction(group.id, data.members)
        .then((res) => {
          if (res.status === "SUCCESS") {
            mutate((key) => {
              return Array.isArray(key) && key.every((k) => ["groups", "group"].includes(k));
            });
            router.replace(qs({ form: undefined }), { scroll: false });
            enqueueSnackbar(res.message, { variant: "success" });
          }
          if (res.status === "ERROR") {
            enqueueSnackbar(res.message, { variant: "error" });
          }
        })
        .catch((err) => {
          const { message } = handleError(err);
          enqueueSnackbar(message, { variant: "error" });
        });
    });
  };

  const getValue = (index: number, name: keyof GroupMemberSchemaType) => {
    const values = form.getValues(`members.${index}`);

    return values[name];
  };

  const isGroupOwner = (index: number) => getValue(index, "user_id") === group?.user_id;

  const watchedMembers = form.watch("members");
  const canEdit = hasAccess(currentUser.id, [group?.user_id]);

  return (
    <Box>
      {group?.type === "personal" && (
        <Alert severity="warning" sx={{ mb: 4 }}>
          Change the group type to shared so other members can access it.
        </Alert>
      )}

      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Manage your group members and define how expenses are split among them. To enable splitting,
        at least two members must participate, and the total percentage must equal 100%.
      </Typography>

      <form autoComplete="off" onSubmit={form.handleSubmit(onSubmit)}>
        {fields.map((member, index) => (
          <GridContainer container spacing={1} key={`${index}-${member.id}`}>
            <Grid size={{ xs: 12, md: 3 }}>
              <Box sx={{ display: { xs: "flex" }, gap: 1 }}>
                <NonEditableField>{getValue(index, "name") || "-"}</NonEditableField>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={() => remove(index)}
                  disabled={isPending || isGroupOwner(index) || !canEdit}
                  sx={{ display: { xs: "flex", md: "none" }, borderRadius: "4px" }}
                >
                  <CloseRounded />
                </Button>
              </Box>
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
                    disabled={isPending || !canEdit}
                    onChange={(e) => onChange(e.target.value)}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 1 }} sx={{ display: { xs: "none", md: "block" } }}>
              <IconButton
                type="button"
                onClick={() => remove(index)}
                disabled={isPending || isGroupOwner(index) || !canEdit}
              >
                <CloseRounded />
              </IconButton>
            </Grid>
          </GridContainer>
        ))}

        <PercentageFeedback members={watchedMembers} />

        {canEdit && (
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
        )}
      </form>
    </Box>
  );
}
