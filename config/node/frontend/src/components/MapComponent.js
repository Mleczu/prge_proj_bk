import React, {useRef, useEffect} from 'react';
import Map from "ol/Map";
import TileLayer from "ol/layer/Tile";
import View from "ol/View";
import OSM from 'ol/source/OSM';
import {useGeographic} from 'ol/proj';
import "ol/ol.css";
import {TileWMS} from "ol/source";
import VectorLayer from "ol/layer/Vector"
import VectorSource from "ol/source/Vector";
import GeoJSON from "ol/format/GeoJSON";
import {Fill, Stroke, Style} from "ol/style";
import LayerGroup from "ol/layer/Group";
import LayerSwitcher from "ol-layerswitcher";
import './MapComponent.css'

function MapComponent(props) {
    const mapRef = useRef(null);

    useGeographic()
    useEffect(
        () => {
            const map = new Map({
                target: mapRef.current,
                layers: [
                    new LayerGroup({
                        title: 'Mapa bazowa OSM',
                        visible: false,
                        layers: [
                            new TileLayer({
                                source: new OSM(),
                            }),
                        ]
                    }),
                    new LayerGroup({
                        title: 'Warstwy WMS',
                        layers: [
                            new TileLayer({
                                source: new TileWMS({
                                    url: 'http://localhost:9004/geoserver/prge/wms?',
                                    params: {
                                        'LAYERS': 'prge:budynki',
                                        'TILED': true
                                    }
                                })
                            }),
                            new TileLayer({
                                source: new TileWMS({
                                    url: 'http://localhost:9004/geoserver/prge/wms?',
                                    params: {
                                        'LAYERS': 'prge:drogi',
                                        'TILED': true
                                    }
                                })
                            }),
                            new TileLayer({
                                source: new TileWMS({
                                    url: 'http://localhost:9004/geoserver/prge/wms?',
                                    params: {
                                        'LAYERS': 'prge:tory',
                                        'TILED': true
                                    }
                                })
                            }),
                        ]
                    }),

                    new LayerGroup({
                        title: 'Warstwy WFS',
                        layers: [
                            new VectorLayer({
                                title: 'Drogi WFS',
                                visible: false,
                                source: new VectorSource({
                                    format: new GeoJSON(),
                                    url: 'http://localhost:9004/geoserver/prge/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=prge%3Adrogi&srsName=EPSG:4326&outputFormat=application%2Fjson'
                                }),
                                style: new Style({
                                    stroke: new Stroke({
                                        color: '#1b72e1',
                                        width: 2
                                    }),
                                    fill: new Fill({
                                        color: '#30507a'
                                    })
                                })
                            })
                        ]
                    }),
                ],
                view: new View({
                    center: [21, 52],
                    zoom: 6,
                })

            });

            const layerSwitcher = new LayerSwitcher({
                activationMode: 'click',
                startActive: true,
                groupSelectStyle: 'children',
                reverse: true
            })
            map.addControl(layerSwitcher)

            return () => {
                map.removeControl(layerSwitcher)
                map.setTarget(null)
            }
        }, [])

    return (
        <div className='mapComponent' ref={mapRef}></div>
    );
}

export default MapComponent;