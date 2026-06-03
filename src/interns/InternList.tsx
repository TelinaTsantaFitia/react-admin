import { QuickInternCreate } from "./QuickInternCreate";
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  ReferenceField,
  SearchInput,
  SelectInput,
  EditButton,
  DeleteButton,
} from "react-admin";

const ListActions = () => <QuickInternCreate />;

const internFilters = [
  <SearchInput key="q" source="q" alwaysOn />,

  <SelectInput
    key="department"
    source="department"
    label="Département"
    choices={[
      { id: "Informatique", name: "Informatique" },
      { id: "Marketing", name: "Marketing" },
      { id: "RH", name: "RH" },
      { id: "Finance", name: "Finance" },
    ]}
  />,

  <SelectInput
    key="isRemunerate"
    source="isRemunerate"
    label="Rémunéré"
    choices={[
      { id: true, name: "Oui" },
      { id: false, name: "Non" },
    ]}
  />,
];

export const InternList = () => (
  <List filters={internFilters} actions={<ListActions />}>
    <Datagrid rowClick="show">
      <TextField source="firstName" label="Prénom" />

      <TextField source="lastName" label="Nom" />

      <EmailField source="email" />

      <TextField source="department" />

      <BooleanField source="isRemunerate" label="Rémunéré" />

      <NumberField
        source="remuneration"
        options={{
          style: "currency",
          currency: "EUR",
        }}
      />

      <ReferenceField source="managerId" reference="employees" label="Manager">
        <TextField source="firstName" />
      </ReferenceField>

      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);
