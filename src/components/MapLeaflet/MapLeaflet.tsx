import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Leaflet from 'leaflet';

export const MapLeaflet: React.FC = (): React.JSX.Element => {
    const corner1 = Leaflet.latLng(-90, -200);
    const corner2 = Leaflet.latLng(90, 200);
    const bounds = Leaflet.latLngBounds(corner1, corner2);

    return (
        <MapContainer
            center={[51.505, -0.09]}
            style={{ height: '85vh', width: '180vh' }}
            zoom={2}
            minZoom={2}
            maxZoom={13}
            scrollWheelZoom={true}
            maxBounds={bounds}
            maxBoundsViscosity={1}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        </MapContainer>
    );
};
