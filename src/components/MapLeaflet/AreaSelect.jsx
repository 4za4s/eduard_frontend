import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
// import 'leaflet-area-select';

const verifyArea = (bounds) => {
    const {
        _northEast: { lat: lat1, lng: lng1 },
        _southWest: { lat: lat2, lng: lng2 }
    } = bounds;
    return getDistanceFromLatLonInKm(lat1, lng1, lat2, lng2) < Math.sqrt(800);
};

function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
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

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

export const AreaSelect = ({ setAlertOpen, setSelectedArea, isDemo }) => {
    const map = useMap();
    let curRec = null;

    useEffect(() => {
        if (!map.selectArea) return;

        map.selectArea.enable();

        map.on('areaselected', (e) => {
            console.log(isDemo);
            if (isDemo) {
                setAlertOpen(true);
                return;
            }
            if (verifyArea(e.bounds)) {
                if (curRec != null) {
                    curRec.remove(map);
                }
                console.log(e.bounds);
                curRec = L.rectangle(e.bounds, { color: 'blue', weight: 1 });
                curRec.addTo(map);
                setSelectedArea(e.bounds);
            } else {
                setAlertOpen(true);
            }
        });

        // You can restrict selection area like this:
        const bounds = map.getBounds().pad(-0.25); // save current map bounds as restriction area
        // check restricted area on start and move
        map.selectArea.setValidate((layerPoint) => {
            return bounds.contains(this._map.layerPointToLatLng(layerPoint));
        });

        // now switch it off
        map.selectArea.setValidate();

        // map.selectArea.setCtrlKey(true);
    }, [map]);

    return null;
};
