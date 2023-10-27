import {
    Divider,
    Drawer,
    Toolbar,
    Typography,
    Stack,
    Button,
    Alert,
    Dialog,
    DialogContent,
    AlertColor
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
import { getEduard, setMapDetails } from '../../store/eduardSlice';
import { useEffect, useState } from 'react';
import { api } from '../../common/constants';
import { saveAs } from 'file-saver';

async function generateMap(
    mapDetails: any,
    selectedArea: any,
    filename: string,
    mapUrl: string,
    setDetails: (mapDetails: any) => void,
    addReliefMap: (reliefMap: string) => void,
    token: any,
    alertOpen: (severity: string, text: string) => void
) {
    // check if area is selected
    if (!selectedArea) return;

    // call api to download selected region if not already downloaded
    if (mapUrl == '' || filename == '') {
        const map_data = await api('download_map/', 'POST', token, {
            // Bounds of the region selected
            south: selectedArea._southWest.lat,
            north: selectedArea._northEast.lat,
            west: selectedArea._southWest.lng,
            east: selectedArea._northEast.lng,
            amount: 0
        }).then((response: Response) => {
            if (response.ok) {
                alertOpen('success', 'Map Downloaded');
                return response.json();
            } else {
                alertOpen('error', 'Error Downloading Map');
                return { filename: '' };
            }
        });
        // Store the filename of the downloaded map for future use
        setDetails({
            ...mapDetails,
            filename: map_data.filename
        });
        filename = map_data.filename;
    }

    // call api to generate map
    if (filename) {
        const relief_map = await api('generate_map/', 'POST', token, {
            // Map file
            map_name: filename,
            // NN parameters
            macroDisplayedValue: mapDetails.generalization.macro,
            microDisplayedValue: mapDetails.generalization.micro,
            illuminationDisplayedValue: mapDetails.Illumination,
            flatAreasAmountDisplayedValue: mapDetails.flat.amount,
            flatAreasSizeDisplayedValue: mapDetails.flat.size,
            terrainTypeDisplayedValue1: mapDetails.terrain[0],
            terrainTypeDisplayedValue2: mapDetails.terrain[1],
            nnType: 1,
            aerialPerpectiveDisplayedValue: mapDetails.aerial,
            contrastDisplayedValue: mapDetails.contrast
        }).then((response: Response) => {
            if (response.ok) {
                alertOpen('success', 'Map Generated');
                return response.json();
            } else {
                alertOpen('error', 'Error Generating Map');
                setMapDetails({
                    ...mapDetails,
                    filename: ''
                });
            }
        });

        // add the link to the generated map to the
        addReliefMap(relief_map.url);
    }

    return filename;
}

function downloadMap(map: string) {
    if (map == '') return;

    saveAs(map, 'reliefMap.jpg');
}

async function getMaps(token: string) {
    if (token) {
        const options = await api('elevation_maps/', 'GET', token, {}).then(
            (res: Response) => res.json()
        );
        return options;
    }

    return [];
}

export interface SideBarProps {
    sideBarOpen: boolean;
    selectedArea: any;
    addReliefMap: (reliefMap: string) => void;
    mapUrl: string;
}

export const SideBar: React.FC<SideBarProps> = ({
    sideBarOpen,
    selectedArea,
    addReliefMap,
    mapUrl
}: SideBarProps): React.JSX.Element => {
    const token = useSelector(getEduard).credential.token;
    const drawerWidth: number = 300;
    const [mapDetails, setDetails] = useState(
        JSON.parse(localStorage.getItem('mapDetails') || 'null') ||
            useSelector(getEduard).mapDetails
    );
    const [alertOpen, setAlertOpen] = useState(false);
    const [alertText, setAlertText] = useState('');
    const [alertSeverity, setAlertSeverity] = useState('info');

    function openAlert(severity: string, text: string) {
        setAlertSeverity(severity);
        setAlertText(text);
        setAlertOpen(true);
    }

    const options = getMaps(token);

    useEffect(() => {
        setMapDetails(mapDetails);
        localStorage.setItem('mapDetails', JSON.stringify(mapDetails));
    }, [mapDetails, alertOpen]);

    return (
        <>
            <Dialog
                open={alertOpen}
                onClose={() => {
                    setAlertOpen(false);
                }}
                onClick={() => {
                    setAlertOpen(false);
                }}
            >
                <DialogContent>
                    <Alert severity={alertSeverity as AlertColor}>
                        {alertText}
                    </Alert>
                </DialogContent>
            </Dialog>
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
                        {}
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
                            onClick={async () => {
                                if (mapUrl) {
                                    openAlert('info', 'Generating Map');
                                } else {
                                    openAlert(
                                        'info',
                                        'Downloading and Generating Map'
                                    );
                                }
                                generateMap(
                                    mapDetails,
                                    selectedArea,
                                    mapDetails.filename,
                                    mapUrl,
                                    setDetails,
                                    addReliefMap,
                                    token,
                                    openAlert
                                );
                            }}
                        >
                            {mapUrl ? 'Generate' : 'Select'}
                        </Button>
                        <Button
                            variant="outlined"
                            onClick={() => downloadMap(mapUrl)}
                        >
                            Download
                        </Button>
                    </Stack>
                </Stack>
            </Drawer>
        </>
    );
};
