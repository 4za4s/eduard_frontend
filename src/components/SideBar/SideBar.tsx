import {
    Box,
    Divider,
    Drawer,
    Slider,
    Toolbar,
    Typography,
    IconButton,
    Stack,
    Input,
    styled,
    Button
} from '@mui/material';

import {
    Header,
    TextSlider,
    NoTextSlider,
    TerrainSlider,
    ModelButtonGroup,
    IlluminationSlider
} from './components';

export interface SideBarProps {
    sideBarOpen: boolean;
}

export const SideBar: React.FC<SideBarProps> = ({
    sideBarOpen
}: SideBarProps): React.JSX.Element => {
    const drawerWidth: number = 300;
    return (
        <Drawer
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: {
                    width: drawerWidth,
                    boxSizing: 'border-box'
                }
            }}
            variant="persistent"
            anchor="right"
            open={sideBarOpen}
        >
            <Toolbar />
            <Stack
                direction="column"
                divider={
                    <Divider
                        variant="middle"
                        flexItem
                        sx={{ marginTop: '1px' }}
                    />
                }
            >
                <>
                    <ModelButtonGroup />
                    <IlluminationSlider />
                </>
                <>
                    <Header
                        title="Generalization"
                        link="https://docs.google.com/document/d/1D1Yr6j6CyiKDiTfUCBQNPL1uBgPKMtAVZ3EB7iP5ShU/edit#heading=h.c85ohbjxo6zc"
                    />
                    <TextSlider
                        label={'Macro'}
                        defaultValue={50}
                        min={0}
                        max={100}
                        step={1}
                    />
                    <TextSlider
                        label={'Micro'}
                        defaultValue={5}
                        min={0}
                        max={10}
                        step={1}
                    />
                </>
                <>
                    <Header
                        title="Aerial Perspective"
                        link="https://docs.google.com/document/d/1D1Yr6j6CyiKDiTfUCBQNPL1uBgPKMtAVZ3EB7iP5ShU/edit#heading=h.6oi5ahfc5ukx"
                    />
                    <NoTextSlider
                        label={'AerialPerspective'}
                        defaultValue={50}
                        min={0}
                        max={100}
                        step={1}
                    />
                </>
                <>
                    <Header
                        title="Contrast"
                        link="https://docs.google.com/document/d/1D1Yr6j6CyiKDiTfUCBQNPL1uBgPKMtAVZ3EB7iP5ShU/edit#heading=h.44hsp03rduh8"
                    />
                    <NoTextSlider
                        label={'Contrast'}
                        defaultValue={50}
                        min={0}
                        max={100}
                        step={1}
                    />
                </>
                <>
                    <Header
                        title="Terrain Type"
                        link="https://docs.google.com/document/d/1D1Yr6j6CyiKDiTfUCBQNPL1uBgPKMtAVZ3EB7iP5ShU/edit#heading=h.h43a96dz10os"
                    />
                    <TerrainSlider />
                </>
                <>
                    <Header
                        title="Flat Area Details"
                        link="https://docs.google.com/document/d/1D1Yr6j6CyiKDiTfUCBQNPL1uBgPKMtAVZ3EB7iP5ShU/edit#heading=h.8o6xjfjjxtop"
                    />
                    <TextSlider
                        label={'Amount'}
                        defaultValue={50}
                        min={0}
                        max={100}
                        step={1}
                    />
                    <TextSlider
                        label={'Size'}
                        defaultValue={5}
                        min={0}
                        max={10}
                        step={1}
                    />
                </>
                <>
                    <Typography variant="body2" ml={2} mt={0.5} gutterBottom>
                        Map Information
                    </Typography>
                    <Typography variant="body2" ml={3} mt={0.25} gutterBottom>
                        North-West Point:
                    </Typography>
                    <Typography variant="body2" ml={3} mt={0.25} gutterBottom>
                        South-East Point:
                    </Typography>
                </>
                <Stack
                    direction="row"
                    width={240}
                    alignSelf="center"
                    spacing={1}
                    marginTop={1}
                >
                    <Button variant="outlined">Generate</Button>
                    <Button variant="outlined">Download</Button>
                </Stack>
            </Stack>
        </Drawer>
    );
};
