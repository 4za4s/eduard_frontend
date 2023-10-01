import { Avatar, Box, Button, IconButton, Stack } from '@mui/material';
import TurnedInNotIcon from '@mui/icons-material/TurnedInNot';

export const ModelButtonGroup: React.FC = (): React.JSX.Element => {
    return (
        <Box width={240} alignSelf="center" marginTop={0.5}>
            <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                spacing={1}
            >
                <Button
                    startIcon={<Avatar src={'../large.png'} />}
                    children={' '}
                />
                <Button
                    startIcon={<Avatar src={'../medium.png'} />}
                    children={' '}
                />
                <Button
                    startIcon={<Avatar src={'../small.png'} />}
                    children={' '}
                />
                <IconButton>
                    <TurnedInNotIcon style={{ fontSize: 16 }} />
                </IconButton>
            </Stack>
        </Box>
    );
};
