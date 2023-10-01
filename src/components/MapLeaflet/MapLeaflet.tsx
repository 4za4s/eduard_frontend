import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Leaflet, { CRS } from 'leaflet';
import AreaSelect from './AreaSelect';
import 'leaflet-area-select';

export interface MapLeafletProps {
    isGeographic: boolean;
}

export const MapLeaflet: React.FC<MapLeafletProps> = ({
    isGeographic
}: MapLeafletProps): React.JSX.Element => {
    const corner1 = Leaflet.latLng(-90, -200);
    const corner2 = Leaflet.latLng(90, 200);
    const bounds = Leaflet.latLngBounds(corner1, corner2);

    const crs = isGeographic ? CRS.EPSG4326 : CRS.EPSG3395;

    return (
        <MapContainer
            center={[51.505, -0.09]}
            style={{ height: '88vh' }}
            zoom={2}
            minZoom={2}
            maxZoom={13}
            scrollWheelZoom={true}
            maxBounds={bounds}
            maxBoundsViscosity={1}
            crs={crs}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <AreaSelect />
        </MapContainer>
    );
};
