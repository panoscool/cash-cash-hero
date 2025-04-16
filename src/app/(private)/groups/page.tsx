import { getCurrentUser } from "@/lib/auth/current-user";
import { getGroups } from "@/server/services/group";
import { Container, Divider, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import Link from "next/link";

export default async function GroupsPage() {
  const user = await getCurrentUser();

  if (!user) {
    return <Typography>User not found</Typography>;
  }

  const groups = await getGroups(user.id);

  return (
    <Container sx={{ pt: 2 }}>
      <Typography variant="h5" fontWeight="bold">
        Groups
      </Typography>
      <Typography variant="body1">
        Select a group to view its transactions and statistics
      </Typography>

      <Divider sx={{ py: 2 }} />

      <List component="div">
        {groups?.map((group) => (
          <ListItemButton
            key={group.id}
            component={Link}
            href={`/groups/${group.id}`}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <ListItemText primary={group.name} secondary={group.description} />
            <span>{group.currency}</span>
          </ListItemButton>
        ))}
      </List>
    </Container>
  );
}
