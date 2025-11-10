import { DataTable, List, Show, SimpleShowLayout, NumberField,TextField, Edit, SimpleForm, NumberInput, TextInput, Create} from 'react-admin';

export const AuthorList = () => (
    <List>
        <DataTable>
            <DataTable.NumberCol source="birth_year" />
            <DataTable.Col source="country" />
            <DataTable.NumberCol source="created_at" />
            <DataTable.Col source="id" />
            <DataTable.Col source="name" />
        </DataTable>
    </List>
);

export const AuthorShow = () => (
    <Show>
        <SimpleShowLayout>
            <NumberField source="birth_year" />
            <TextField source="country" />
            <NumberField source="created_at" />
            <TextField source="id" />
            <TextField source="name" />
        </SimpleShowLayout>
    </Show>
);

export const AuthorEdit = () => (
    <Edit>
        <SimpleForm>
            <NumberInput source="birth_year" />
            <TextInput source="country" />
            <NumberInput source="created_at" />
            <TextInput source="id" />
            <TextInput source="name" />
        </SimpleForm>
    </Edit>
);

export const AuthorCreate = () => (
    <Create>
        <SimpleForm>
            <NumberInput source="birth_year" />
            <TextInput source="country" />
            <NumberInput source="created_at" />
            <TextInput source="id" />
            <TextInput source="name" />
        </SimpleForm>
    </Create>
);