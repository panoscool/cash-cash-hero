import { Typography } from "@mui/material";
import Collapse from "@mui/material/Collapse";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Link from "next/link";
import { Empty } from "@/components/empty";
import { useGroups } from "@/hooks/use-service";

type Props = {
  isOpen: (menu: "groups") => boolean;
  isActive: (path: string) => boolean;
  onClose: (e: React.MouseEvent) => void;
};

const GroupsMenu = ({ isOpen, isActive, onClose }: Props) => {
  const { data: groups, isLoading } = useGroups();

  return (
    <Collapse in={isOpen("groups")} timeout="auto" unmountOnExit>
      <Empty
        loadingSize={24}
        loading={isLoading}
        hasData={Boolean(groups?.length)}
        emptyState={
          <Typography variant="caption">
            No groups found,{" "}
            <Typography
              variant="caption"
              component={Link}
              href={`/settings?tab=groups`}
            >
              create one
            </Typography>
          </Typography>
        }
      >
        <List component="div" disablePadding>
          {groups?.map((group) => (
            <ListItemButton
              key={group.id}
              sx={{ pl: 7 }}
              component={Link}
              href={`/groups/${group.id}`}
              selected={isActive(`/groups/${group.id}`)}
              onClick={onClose}
            >
              <ListItemText
                primary={group.name}
                sx={{ textTransform: "capitalize" }}
              />
            </ListItemButton>
          ))}
        </List>
      </Empty>
    </Collapse>
  );
};

export default GroupsMenu;
