import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import dayjs from "dayjs";
import type { TGroup } from "@/lib/types/group";
import { GroupActions, type TEntity } from "./group-actions";

const headers: { key: string; label: string; align?: "left" | "right" }[] = [
  { key: "name", label: "Name", align: "left" },
  { key: "type", label: "Type", align: "right" },
  { key: "currency", label: "Currency", align: "right" },
  { key: "members", label: "Members", align: "right" },
  { key: "created_at", label: "Created At", align: "right" },
  { key: "actions", label: "Actions", align: "right" },
];

type Props = {
  groups: TGroup[];
  setDialogOpen: (dialog: {
    id: string | null;
    entity: TEntity | null;
  }) => void;
};

export default function GroupsTable({ groups, setDialogOpen }: Props) {
  return (
    <TableContainer>
      <Table aria-label="groups table">
        <TableHead>
          <TableRow>
            {headers.map((header) => (
              <TableCell key={header.key} align={header.align}>
                {header.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {groups?.map((group) => (
            <TableRow
              key={group.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell
                component="th"
                scope="row"
                sx={{ textTransform: "capitalize" }}
              >
                {group.name}
              </TableCell>
              <TableCell align="right">{group.type}</TableCell>
              <TableCell align="right">{group.currency}</TableCell>
              <TableCell align="right">
                {group.members?.length || "-"}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {dayjs(group.created_at).format("DD MMM YYYY")}
              </TableCell>
              <TableCell align="right">
                <GroupActions group={group} setDialogOpen={setDialogOpen} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
