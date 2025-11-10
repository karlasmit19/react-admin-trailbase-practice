import { DataTable, EmailField, List, Show, SimpleShowLayout, TextField, Edit, SimpleForm, TextInput, Create} from 'react-admin';

const userFilters = [
 <TextInput label="Search" source="email" alwaysOn />
];

export const UserList = () => (
    <List filters={userFilters}>
        <DataTable>
            <DataTable.Col source="email">
                <EmailField source="email" />
            </DataTable.Col>
            <DataTable.Col source="id" />
            <DataTable.Col source="password" />
        </DataTable>
    </List>
);


export const UserShow = () => (
    <Show title={<TextField source="password"/>}>
        <SimpleShowLayout>
            <EmailField source="email" />
            <TextField source="id" />
            <TextField source="password" />
        </SimpleShowLayout>
    </Show>
);



export const UserEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="email" />
            <TextInput source="id" />
            <TextInput source="password" />
        </SimpleForm>
    </Edit>
);

export const UserCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="email" />
            <TextInput source="id" />
            <TextInput source="password" />
        </SimpleForm>
    </Create>
);