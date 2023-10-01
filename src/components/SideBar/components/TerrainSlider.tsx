import { Box, Stack, Slider, OutlinedInput } from '@mui/material';
import { useEffect, useState } from 'react';
import TerrainIcon from '@mui/icons-material/Terrain';
import WaterIcon from '@mui/icons-material/Water';

export interface TerrainSlider {
    defaultValue: number[];
    onChange: (input: number[]) => void;
}

export const TerrainSlider: React.FC<TerrainSlider> = ({
    defaultValue,
    onChange
}): React.JSX.Element => {
    const [range, setRange] = useState(defaultValue);

    useEffect(() => {
        onChange(range);
    }, [range]);

    return (
        <Box width={240} alignSelf="center" marginBottom={0.5}>
            <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                spacing={1}
                marginBottom={3}
            >
                <Box width={70}>
                    <OutlinedInput
                        value={range[0]}
                        size="small"
                        onChange={(e: any) => {
                            const newValue: number = e.target.value;
                            const [_, curHigh]: number[] = range;
                            const newLow =
                                newValue > 0
                                    ? newValue < curHigh
                                        ? newValue
                                        : curHigh
                                    : 0;
                            setRange([newLow, curHigh]);
                        }}
                        inputProps={{
                            step: 1,
                            min: 0,
                            max: 100,
                            type: 'number',
                            style: { fontSize: '0.75rem', padding: '0.2rem' }
                        }}
                    />
                </Box>
                <Slider
                    size="small"
                    value={range}
                    onChange={(e: any) => {
                        setRange(e.target.value);
                    }}
                    valueLabelDisplay="auto"
                    aria-labelledby={'terrain-slider'}
                    marks={[
                        { value: 0, label: <WaterIcon /> },
                        { value: 100, label: <TerrainIcon /> }
                    ]}
                />
                <Box width={70}>
                    <OutlinedInput
                        value={range[1]}
                        size="small"
                        onChange={(e: any) => {
                            const newValue: number = e.target.value;
                            const [curLow, _]: number[] = range;
                            const newHigh =
                                newValue < 100
                                    ? newValue > curLow
                                        ? newValue
                                        : curLow
                                    : 100;
                            setRange([curLow, newHigh]);
                        }}
                        inputProps={{
                            step: 1,
                            min: 0,
                            max: 100,
                            type: 'number',
                            style: { fontSize: '0.75rem', padding: '0.2rem' }
                        }}
                    />
                </Box>
            </Stack>
        </Box>
    );
};
