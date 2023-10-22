import L from 'leaflet';
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
// import 'leaflet-area-select';

const verifyArea = (bounds: any) => {
    const {
        _northEast: { lat: lat1, lng: lng1 },
        _southWest: { lat: lat2, lng: lng2 }
    } = bounds;
    return getDistanceFromLatLonInKm(lat1, lng1, lat2, lng2) < Math.sqrt(800);
};

function getDistanceFromLatLonInKm(lat1: any, lon1: any, lat2: any, lon2: any) {
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(lat2 - lat1); // deg2rad below
    var dLon = deg2rad(lon2 - lon1);
    var a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) *
            Math.cos(deg2rad(lat2)) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var d = R * c; // Distance in km
    return d;
}

function deg2rad(deg: any) {
    return deg * (Math.PI / 180);
}

export interface AreaSelectProps {
    setAlertOpen: (input: boolean) => void;
    setSelectedArea: () => void;
    isDemo: boolean;
}

export const AreaSelect: React.FC<AreaSelectProps> = ({
    setAlertOpen,
    setSelectedArea,
    isDemo
}): React.ReactElement => {
    const map = useMap();
    let curRec: any = null;
    if (isDemo) {
        map.flyTo([-36.91320385423351, 147.3532148476227], 8);
    }

    useEffect(() => {
        // @ts-ignore
        if (!map.selectArea) return;
        // @ts-ignore
        map.selectArea.enable();

        if (isDemo) {
            if (curRec != null) {
                curRec.remove(map);
            }
            const corner1 = L.latLng(-36.91320385423351, 147.22957375404567);
            const corner2 = L.latLng(-36.83155361074245, 147.3532148476227);
            const areaSelected: any = L.latLngBounds(corner1, corner2);
            if (curRec != null) {
                curRec.remove(map);
            }
            curRec = L.rectangle(areaSelected, { color: 'blue', weight: 1 });
            curRec.addTo(map);
            // @ts-ignore
            setSelectedArea(areaSelected);
        }

        map.off('areaselected');
        map.on('areaselected', (e) => {
            if (isDemo) {
                setAlertOpen(true);
                return;
            }
            // @ts-ignore
            if (verifyArea(e.bounds)) {
                if (curRec != null) {
                    curRec.remove(map);
                }
                // @ts-ignore
                curRec = L.rectangle(e.bounds, { color: 'blue', weight: 1 });
                curRec.addTo(map);
                // @ts-ignore
                setSelectedArea(e.bounds);
            } else {
                setAlertOpen(true);
            }
        });

        // You can restrict selection area like this:
        const bounds = map.getBounds().pad(-0.25); // save current map bounds as restriction area
        // check restricted area on start and move
        // @ts-ignore
        map.selectArea.setValidate((layerPoint) => {
            // @ts-ignore
            return bounds.contains(this._map.layerPointToLatLng(layerPoint));
        });

        // now switch it off
        // @ts-ignore
        map.selectArea.setValidate();

        // map.selectArea.setCtrlKey(true);
    }, [map, isDemo]);

    return <></>;
};
