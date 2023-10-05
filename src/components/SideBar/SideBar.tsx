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

import { useSelector } from 'react-redux';
import {
    getEduard,
    setMapDetails,
    setReliefMap
} from '../../store/eduardSlice';
import { useEffect, useState } from 'react';

function generateMap(mapDetails: any, addReliefMap: any) {
    console.log(mapDetails);
    // api call to generate map, get link to relief map
    setReliefMap(
        'https://eduard.earth/gallery_gen/237c12af2e20404dd2b9b4f399c34848_fit.jpg'
    );
    addReliefMap(
        'https://eduard.earth/gallery_gen/237c12af2e20404dd2b9b4f399c34848_fit.jpg'
    );
}

export interface SideBarProps {
    sideBarOpen: boolean;
    selectedArea: any;
    addReliefMap: (reliefMap: string) => void;
}

export const SideBar: React.FC<SideBarProps> = ({
    sideBarOpen,
    selectedArea,
    addReliefMap
}: SideBarProps): React.JSX.Element => {
    const drawerWidth: number = 300;
    const [mapDetails, setDetails] = useState(
        JSON.parse(localStorage.getItem('mapDetails') || 'null') ||
            useSelector(getEduard).mapDetails
    );

    useEffect(() => {
        setMapDetails(mapDetails);
        localStorage.setItem('mapDetails', JSON.stringify(mapDetails));
    });

    return (
        <Drawer
            sx={{
                width: drawerWidth,
                flexShrink: 1,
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
                    <IlluminationSlider
                        defaultValue={mapDetails.Illumination}
                        onChange={(Illumination: number) => {
                            setDetails({
                                ...mapDetails,
                                Illumination: Illumination
                            });
                        }}
                    />
                </>
                <>
                    <Header
                        title="Generalization"
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page23.html"
                    />
                    <TextSlider
                        label={'Macro'}
                        defaultValue={mapDetails.generalization.macro}
                        min={0}
                        max={100}
                        step={1}
                        onChange={(macro) => {
                            setDetails({
                                ...mapDetails,
                                generalization: {
                                    ...mapDetails.generalization,
                                    macro: macro
                                }
                            });
                        }}
                    />
                    <TextSlider
                        label={'Micro'}
                        defaultValue={mapDetails.generalization.micro}
                        min={0}
                        max={10}
                        step={1}
                        onChange={(micro) => {
                            setDetails({
                                ...mapDetails,
                                generalization: {
                                    ...mapDetails.generalization,
                                    micro: micro
                                }
                            });
                        }}
                    />
                </>
                <>
                    <Header
                        title="Aerial Perspective"
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page24.html"
                    />
                    <NoTextSlider
                        label={'AerialPerspective'}
                        defaultValue={mapDetails.aerial}
                        min={0}
                        max={100}
                        step={1}
                        onChange={(aerial) => {
                            setDetails({
                                ...mapDetails,
                                aerial: aerial
                            });
                        }}
                    />
                </>
                <>
                    <Header
                        title="Contrast"
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page30.html"
                    />
                    <NoTextSlider
                        label={'Contrast'}
                        defaultValue={mapDetails.contrast}
                        min={0}
                        max={100}
                        step={1}
                        onChange={(contrast) => {
                            setDetails({
                                ...mapDetails,
                                contrast: contrast
                            });
                        }}
                    />
                </>
                <>
                    <Header
                        title="Terrain Type"
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page26.html"
                    />
                    <TerrainSlider
                        defaultValue={mapDetails.terrain}
                        onChange={(terrain) => {
                            setDetails({
                                ...mapDetails,
                                terrain: terrain
                            });
                        }}
                    />
                </>
                <>
                    <Header
                        title="Flat Area Details"
                        link="https://eduard.earth/user_guide/en-US.lproj/index.html?Page25.html"
                    />
                    <TextSlider
                        label={'Amount'}
                        defaultValue={mapDetails.flat.amount}
                        min={0}
                        max={100}
                        step={1}
                        onChange={(amount) => {
                            setDetails({
                                ...mapDetails,
                                flat: {
                                    ...mapDetails.flat,
                                    amount: amount
                                }
                            });
                        }}
                    />
                    <TextSlider
                        label={'Size'}
                        defaultValue={mapDetails.flat.size}
                        min={0}
                        max={10}
                        step={1}
                        onChange={(size) => {
                            setDetails({
                                ...mapDetails,
                                flat: {
                                    ...mapDetails.flat,
                                    size: size
                                }
                            });
                        }}
                    />
                </>
                <>
                    <Typography variant="body2" ml={2} mt={0.5}>
                        Selected Area
                    </Typography>
                    {selectedArea ? (
                        <>
                            <Typography variant="body2" ml={3} mt={0.5}>
                                {`North: ${selectedArea._northEast.lat}`}
                                <br />
                                {`East: ${selectedArea._northEast.lng}`}
                            </Typography>
                            <Typography variant="body2" ml={3}>
                                {`South: ${selectedArea._southWest.lat}`}
                                <br />
                                {`West: ${selectedArea._southWest.lng}`}
                            </Typography>
                        </>
                    ) : (
                        <Typography variant="body2" ml={3}>
                            Please Select a Map Area
                            <br />
                            (hold ctrl and drag click)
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
                    <Button
                        variant="outlined"
                        onClick={() => generateMap(mapDetails, addReliefMap)}
                    >
                        Generate
                    </Button>
                    <Button variant="outlined">Download</Button>
                </Stack>
            </Stack>
        </Drawer>
    );
};
