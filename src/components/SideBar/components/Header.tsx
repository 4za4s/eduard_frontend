import { IconButton, Typography, Stack } from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

export interface HeaderProps {
    title: string;
    link: string;
}

export const Header: React.FC<HeaderProps> = ({
    title,
    link
}: HeaderProps): React.JSX.Element => {
    return (
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
        >
            <Typography variant="body2" ml={2} mt={0.5} gutterBottom>
                {title}
            </Typography>
            <IconButton
                onClick={() => {
                    window.open(link, '_blank');
                }}
            >
                <HelpOutlineIcon style={{ fontSize: 16 }} />
            </IconButton>
        </Stack>
    );
};
