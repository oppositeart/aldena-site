import React, {useEffect} from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import s from './GoogleMap.module.scss';
import mapStyle from './styleGray';

const mapCenter = {lat: 50.029566, lng: 36.326697};
const mapOptions = {
    center: mapCenter,
    zoom: 14,
    mapTypeControl: false,
    streetViewControl: false,
    styles: mapStyle
}

const Map = () => {
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: "AIzaSyB5dyqi6d7RQSngFN_abLK8YtilJ8Vl8Z4"
    });

    return isLoaded ? (<GoogleMap
        options={mapOptions}
        mapContainerClassName={s.container}
    >
        <>
            <Marker position={mapCenter} animation={window.google.maps.Animation.DROP} />
        </>
    </GoogleMap>
    ) : <></>
}

export default React.memo(Map)
