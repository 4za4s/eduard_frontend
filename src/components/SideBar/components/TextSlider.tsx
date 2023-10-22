import { Box, Stack, Typography, Slider, OutlinedInput } from '@mui/material';
import { useEffect, useState } from 'react';

export interface TextSliderProps {
    label: string;
    defaultValue: number;
    min: number;
    max: number;
    step: number;
    onChange: (input: number) => void;
}

export const TextSlider: React.FC<TextSliderProps> = ({
    label,
    defaultValue,
    min,
    max,
    step,
    onChange
}: TextSliderProps): React.JSX.Element => {
    const [fieldValue, setFieldValue] = useState(defaultValue);

    useEffect(() => {
        onChange(fieldValue);
    }, [fieldValue]);

    return (
        <Box width={240} alignSelf="center" marginBottom={0.5}>
            <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                spacing={1}
            >
                <Box width={80}>
                    <Typography variant="caption">{label}</Typography>
                </Box>
                <Slider
                    size="small"
                    value={fieldValue}
                    valueLabelDisplay="auto"
                    aria-labelledby={`${label}-slider`}
                    min={min}
                    max={max}
                    onChange={(e: any) => {
                        setFieldValue(e.target.value);
                    }}
                />
                <Box width={100}>
                    <OutlinedInput
                        value={fieldValue}
                        size="small"
                        onChange={(e: any) => {
                            const newValue: number = Number(e.target.value);
                            setFieldValue(
                                newValue < max
                                    ? newValue > min
                                        ? newValue
                                        : min
                                    : max
                            );
                        }}
                        inputProps={{
                            step: step,
                            min: min,
                            max: max,
                            type: 'number',
                            'aria-labelledby': `${label}-slider`,
                            style: { fontSize: '0.75rem', padding: '0.25rem' }
                        }}
                    />
                </Box>
            </Stack>
        </Box>
    );
};
