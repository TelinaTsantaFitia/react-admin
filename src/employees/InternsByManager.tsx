import { useRecordContext, useGetList, Link } from "react-admin";

export const InternsByManager = () => {
  const record = useRecordContext();

  const { data, isPending } = useGetList("interns", {
    filter: {
      managerId: record?.id,
    },
  });

  if (!record) return null;

  if (isPending) {
    return <p>Chargement...</p>;
  }

  if (!data?.length) {
    return (
      <>
        <h3>Stagiaires encadrés (0)</h3>
        <p>Aucun stagiaire.</p>
      </>
    );
  }

  return (
    <>
      <h3>Stagiaires encadrés ({data.length})</h3>

      {data.map((intern) => (
        <div key={intern.id}>
          <Link to={`/interns/${intern.id}/show`}>
            {intern.firstname} {intern.lastname}
          </Link>
        </div>
      ))}
    </>
  );
};
