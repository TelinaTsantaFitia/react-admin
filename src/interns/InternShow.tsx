import {
  Show,
  SimpleShowLayout,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  ReferenceField,
  TopToolbar,
  ListButton,
  EditButton,
} from "react-admin";

import { ManagerCard } from "./ManagerCard";

const InternShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
  </TopToolbar>
);

export const InternShow = () => (
  <Show actions={<InternShowActions />}>
    <SimpleShowLayout>
      <TextField source="firstname" />
      <TextField source="lastname" />

      <EmailField source="email" />

      <TextField source="department" />

      <BooleanField source="isRemunerate" />

      <NumberField source="remuneration" />

      <ReferenceField source="managerId" reference="employees" label="Manager">
        <TextField source="firstname" />
      </ReferenceField>

      <ManagerCard />
    </SimpleShowLayout>
  </Show>
);
