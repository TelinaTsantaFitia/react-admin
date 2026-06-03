import {
  Edit,
  SimpleForm,
  TextInput,
  SelectInput,
  NumberInput,
  BooleanInput,
  ReferenceInput,
  AutocompleteInput,
  required,
  email,
  FormDataConsumer,
} from "react-admin";

import { InternTitle } from "./InternTitle";

export const InternEdit = () => (
  <Edit title={<InternTitle />}>
    <SimpleForm>
      <TextInput source="firstname" validate={required()} />
      <TextInput source="lastname" validate={required()} />
      <TextInput source="email" validate={[required(), email()]} />

      <SelectInput
        source="department"
        validate={required()}
        choices={[
          { id: "Informatique", name: "Informatique" },
          { id: "Marketing", name: "Marketing" },
          { id: "RH", name: "RH" },
          { id: "Finance", name: "Finance" },
        ]}
      />

      <ReferenceInput source="managerId" reference="employees">
        <AutocompleteInput
          optionText={(record) => `${record.firstname} ${record.lastname}`}
        />
      </ReferenceInput>

      <BooleanInput source="isRemunerate" />

      <FormDataConsumer>
        {({ formData }) =>
          formData.isRemunerate ? (
            <NumberInput source="remuneration" validate={required()} />
          ) : null
        }
      </FormDataConsumer>
    </SimpleForm>
  </Edit>
);
