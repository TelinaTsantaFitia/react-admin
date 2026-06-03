import { QuickStatusToggle } from "./QuickStatusToggle";
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  SearchInput,
  SelectInput,
  EditButton,
  DeleteButton,
} from "react-admin";

const employeeFilters = [
  <SearchInput key="search" source="q" alwaysOn />,
  <SelectInput
    key="department"
    source="department"
    choices={[
      { id: "Informatique", name: "Informatique" },
      { id: "Marketing", name: "Marketing" },
      { id: "RH", name: "RH" },
      { id: "Finance", name: "Finance" },
    ]}
  />,
];

export const EmployeeList = () => (
  <List filters={employeeFilters} perPage={5}>
    <Datagrid rowClick="show">
      <TextField source="firstName" label="Prénom" />
      <TextField source="lastName" label="Nom" />
      <EmailField source="email" />
      <TextField source="department" label="Département" />
      <NumberField
        source="salary"
        options={{
          style: "currency",
          currency: "EUR",
        }}
      />
      <BooleanField source="active" />

      <EditButton />
      <DeleteButton />
      <EditButton />
      <DeleteButton />
      <QuickStatusToggle />
    </Datagrid>
  </List>
);
