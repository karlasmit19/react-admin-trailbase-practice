// in src/admin/index.tsx
import { Admin, Resource, ListGuesser} from "react-admin";
import { createTrailbaseProvider } from "./ra-trailbase";
import { Dashboard } from "./Dashboard";
import { AuthorList, AuthorEdit, AuthorShow, AuthorCreate } from "./resources/authors";
import { UserList, UserEdit, UserShow, UserCreate  } from "./resources/users";

const Trailbase_URL = "https://expert-fortnight-jj4p754r9q9q2p447-4000.app.github.dev/";
const {dataProvider, authProvider} = await createTrailbaseProvider(Trailbase_URL);

const App = () => (
  <Admin dataProvider={dataProvider} authProvider={authProvider} dashboard={Dashboard}>
    <Resource name="users" list={UserList} show={UserShow} edit={UserEdit} create={UserCreate} />
    <Resource name="books" list={ListGuesser} />
    <Resource name="authors" list={AuthorList} show={AuthorShow} edit={AuthorEdit} create={AuthorCreate}/>
  </Admin>
);

export default App;
