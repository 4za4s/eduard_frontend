import {
    Divider,
    Drawer,
    Toolbar,
    Typography,
    Stack,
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
    selectedArea: any;
}

export const SideBar: React.FC<SideBarProps> = ({
    sideBarOpen,
    selectedArea
}: SideBarProps): React.JSX.Element => {
    const drawerWidth: number = 300;

    console.log(selectedArea);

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
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page23.html"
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
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page24.html"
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
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page30.html"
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
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page26.html"
                    />
                    <TerrainSlider />
                </>
                <>
                    <Header
                        title="Flat Area Details"
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page25.html"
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
                    <Typography variant="body2" ml={2} mt={0.5}>
                        Selected Area
                    </Typography>
                    {selectedArea ? (
                        <>
                            <Typography variant="body2" ml={3} mt={0.5}>
                                {selectedArea._northEast.lat},
                                {selectedArea._northEast.lng}
                            </Typography>
                            <Typography variant="body2" ml={3}>
                                {selectedArea._southWest.lat},
                                {selectedArea._southWest.lng}
                            </Typography>
                        </>
                    ) : (
                        <Typography variant="body2" ml={3}>
                            Please Select a Map Area
                        </Typography>
                    )}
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
