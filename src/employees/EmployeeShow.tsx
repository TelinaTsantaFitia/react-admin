import { InternsByManager } from "./InternsByManager";
import { DepartmentStats } from "./DepartmentStats";
import {
  Show,
  SimpleShowLayout,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  TopToolbar,
  ListButton,
  EditButton,
} from "react-admin";

const EmployeeShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
  </TopToolbar>
);

export const EmployeeShow = () => (
  <Show actions={<EmployeeShowActions />}>
    <SimpleShowLayout>
      <TextField source="firstname" />
      <TextField source="lastname" />
      <EmailField source="email" />
      <TextField source="department" />
      <NumberField source="salary" />
      <BooleanField source="active" />

      <InternsByManager />
      <DepartmentStats />
    </SimpleShowLayout>
  </Show>
);
