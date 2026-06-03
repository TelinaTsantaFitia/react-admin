import { useGetList } from "react-admin";
import { Card, CardContent, Typography } from "@mui/material";

const StatCard = ({ title, value }: { title: string; value: number }) => (
  <Card>
    <CardContent>
      <Typography variant="subtitle2" color="textSecondary">
        {title}
      </Typography>
      <Typography variant="h3">{value}</Typography>
    </CardContent>
  </Card>
);

export const Dashboard = () => {
  const { total: totalEmployees } = useGetList("employees", {
    pagination: { page: 1, perPage: 1 },
  });

  const { total: activeEmployees } = useGetList("employees", {
    pagination: { page: 1, perPage: 1 },
    filter: { active: true },
  });

  const { total: totalInterns } = useGetList("interns", {
    pagination: { page: 1, perPage: 1 },
  });

  const { total: remuneratedInterns } = useGetList("interns", {
    pagination: { page: 1, perPage: 1 },
    filter: { isRemunerate: true },
  });

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 16,
        padding: 24,
      }}
    >
      <StatCard title="Total employés" value={totalEmployees ?? 0} />
      <StatCard title="Employés actifs" value={activeEmployees ?? 0} />
      <StatCard title="Total stagiaires" value={totalInterns ?? 0} />
      <StatCard title="Stagiaires rémunérés" value={remuneratedInterns ?? 0} />
    </div>
  );
};
