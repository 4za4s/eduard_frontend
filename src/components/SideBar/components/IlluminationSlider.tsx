import {
    Box,
    IconButton,
    OutlinedInput,
    Stack,
    Typography
} from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CircularSlider from '@fseehawer/react-circular-slider';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useState } from 'react';

export const IlluminationSlider: React.FC = (): React.JSX.Element => {
    const [position, setPosition] = useState(0);

    return (
        <Box width={240} alignSelf="center" marginTop={0.5} marginBottom={0.5}>
            <Stack direction="row" alignItems="center">
                <Box width={80}>
                    <Typography variant="caption">Illumination</Typography>
                </Box>
                <CircularSlider
                    onChange={(pos: any) => {
                        setPosition(pos);
                    }}
                    width={40}
                    label=""
                    knobSize={20}
                    knobColor="white"
                    min={0}
                    max={359}
                    dataIndex={position}
                    trackSize={4}
                    valueFontSize="0rem"
                    children={<LightModeIcon />}
                />
                <Box width={60} paddingLeft={1.5}>
                    <OutlinedInput
                        value={position}
                        size="small"
                        onChange={(e: any) => {
                            setPosition(e.target.value % 360);
                        }}
                        inputProps={{
                            step: 1,
                            min: 0,
                            max: 359,
                            type: 'number',
                            'aria-labelledby': 'Illumination-slider',
                            style: { fontSize: '0.75rem', padding: '0.25rem' }
                        }}
                    />
                </Box>

                <IconButton
                    onClick={() => {
                        window.open(
                            'https://docs.google.com/document/d/1D1Yr6j6CyiKDiTfUCBQNPL1uBgPKMtAVZ3EB7iP5ShU/edit#heading=h.lkqzx8rmobpr',
                            '_blank'
                        );
                    }}
                >
                    <HelpOutlineIcon style={{ fontSize: 16 }} />
                </IconButton>
            </Stack>
        </Box>
    );
};
