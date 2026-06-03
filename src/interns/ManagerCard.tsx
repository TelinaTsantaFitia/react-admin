import { useRecordContext, useGetOne } from "react-admin";

import { Card, CardContent, Typography } from "@mui/material";

export const ManagerCard = () => {
  const record = useRecordContext();

  const { data, isPending, error } = useGetOne(
    "employees",
    { id: record?.managerId },
    {
      enabled: !!record?.managerId,
    },
  );

  if (!record?.managerId) {
    return <p>Aucun manager associé.</p>;
  }

  if (isPending) {
    return <p>Chargement du manager...</p>;
  }

  if (error) {
    return <p>Erreur lors du chargement.</p>;
  }

  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="h6">Manager</Typography>

        <Typography>
          {data.firstname} {data.lastname}
        </Typography>

        <Typography>{data.department}</Typography>

        <Typography>{data.email}</Typography>

        <Typography>{data.active ? "Actif" : "Inactif"}</Typography>
      </CardContent>
    </Card>
  );
};
