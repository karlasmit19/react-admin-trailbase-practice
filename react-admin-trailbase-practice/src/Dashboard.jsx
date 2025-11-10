
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Button, Title} from 'react-admin';

export const Dashboard = () => (
    <Card>
        <Title title="Welcome to the website" />
        <CardContent>what do you want to see...</CardContent>
         <Button
                    label="View Profile"
                    onClick={(record) => record.email}
                />

    </Card>
);