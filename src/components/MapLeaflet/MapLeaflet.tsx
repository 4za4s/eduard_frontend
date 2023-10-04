import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Leaflet, { CRS } from 'leaflet';
import { AreaSelect } from './AreaSelect';
import 'leaflet-area-select';
import { Alert, Dialog, DialogContent } from '@mui/material';
import { useState } from 'react';
import { ScaleControl } from 'react-leaflet';

export interface MapLeafletProps {
    isGeographic: boolean;
    isDemo: boolean;
    setSelectedArea: any;
}

export const MapLeaflet: React.FC<MapLeafletProps> = ({
    isGeographic,
    setSelectedArea,
    isDemo
}: MapLeafletProps): React.JSX.Element => {
    const [alertOpen, setAlertOpen] = useState(false);
    const corner1 = Leaflet.latLng(-90, -300);
    const corner2 = Leaflet.latLng(90, 300);
    const bounds = Leaflet.latLngBounds(corner1, corner2);

    // if (isDemo) {
    //     setSelectedArea({});
    // }

    // const crs = isGeographic ? CRS.EPSG4326 : CRS.EPSG3395;
    const crs = CRS.EPSG3395;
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
                    {isDemo ? (
                        <Alert severity="error">
                            Cannot Select new region while in demo
                        </Alert>
                    ) : (
                        <Alert severity="error">
                            Selected Area too large, please select an area
                            within 20km
                        </Alert>
                    )}
                </DialogContent>
            </Dialog>
            <MapContainer
                center={[51.505, -0.09]}
                style={{ height: '88vh', flex: 1 }}
                zoom={2}
                minZoom={2}
                maxZoom={13}
                scrollWheelZoom={true}
                maxBounds={bounds}
                maxBoundsViscosity={1}
                crs={crs}
            >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {isDemo ? (
                    <AreaSelect
                        isDemo={true}
                        setAlertOpen={setAlertOpen}
                        setSelectedArea={setSelectedArea}
                    />
                ) : (
                    <AreaSelect
                        isDemo={false}
                        setAlertOpen={setAlertOpen}
                        setSelectedArea={setSelectedArea}
                    />
                )}
                ;
                <ScaleControl position="bottomleft" />
            </MapContainer>
        </>
    );
};
