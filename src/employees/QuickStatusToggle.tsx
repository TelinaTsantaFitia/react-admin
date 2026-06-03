import { Button } from "@mui/material";
import { useRecordContext, useUpdate } from "react-admin";

export const QuickStatusToggle = () => {
  const record = useRecordContext();

  const [update, { isPending }] = useUpdate();

  if (!record) return null;

  const handleClick = () => {
    update("employees", {
      id: record.id,
      data: {
        ...record,
        active: !record.active,
      },
      previousData: record,
    });
  };

  return (
    <Button
      variant="contained"
      color={record.active ? "error" : "success"}
      disabled={isPending}
      onClick={handleClick}
    >
      {record.active ? "Désactiver" : "Activer"}
    </Button>
  );
};
