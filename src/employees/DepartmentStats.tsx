import { useRecordContext, useGetList } from "react-admin";

export const DepartmentStats = () => {
  const record = useRecordContext();

  const { total, isPending } = useGetList("employees", {
    filter: {
      department: record?.department,
      active: true,
    },
    pagination: {
      page: 1,
      perPage: 1,
    },
  });

  if (!record) return null;

  if (isPending) {
    return <p>Chargement...</p>;
  }

  return (
    <>
      <h3>Statistiques département</h3>

      <p>Employés actifs du département : {total}</p>
    </>
  );
};
