import {
  Create,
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

export const InternCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="firstname" label="Prénom" validate={required()} />

      <TextInput source="lastname" label="Nom" validate={required()} />

      <TextInput source="email" validate={[required(), email()]} />

      <SelectInput
        source="department"
        label="Département"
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

      <BooleanInput source="isRemunerate" label="Rémunéré" />

      <FormDataConsumer>
        {({ formData }) =>
          formData.isRemunerate ? (
            <NumberInput source="remuneration" validate={required()} />
          ) : null
        }
      </FormDataConsumer>
    </SimpleForm>
  </Create>
);
