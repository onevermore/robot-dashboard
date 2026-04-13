import { useEffect, useRef } from "react"
import Map from "ol/Map"
import View from "ol/View"
import TileLayer from "ol/layer/Tile"
import OSM from "ol/source/OSM"
import VectorLayer from "ol/layer/Vector"
import VectorSource from "ol/source/Vector"
import Feature from "ol/Feature"
import Point from "ol/geom/Point"
import { fromLonLat } from "ol/proj"
import { Style, Circle, Fill, Stroke } from "ol/style"
import Overlay from "ol/Overlay"
import "ol/ol.css"
import type {Robot} from "../../types/robot.ts";


interface Props {
    robots: Robot[]
    selectedRobotId: number | null
}

const defaultStyle = new Style({
    image: new Circle({
        radius: 8,
        fill: new Fill({ color: "#e74c3c" }),
        stroke: new Stroke({ color: "#fff", width: 2 })
    })
})

const selectedStyle = new Style({
    image: new Circle({
        radius: 12,
        fill: new Fill({ color: "#f39c12" }),
        stroke: new Stroke({ color: "#fff", width: 3 })
    })
})

export default function RobotsMap({ robots, selectedRobotId }: Props) {
    const mapRef = useRef<HTMLDivElement>(null)
    const tooltipRef = useRef<HTMLDivElement>(null)
    const mapInstanceRef = useRef<Map | null>(null)
    const vectorSourceRef = useRef(new VectorSource())
    const overlayRef = useRef<Overlay | null>(null)

    useEffect(() => {
        if (!mapRef.current || !tooltipRef.current) return

        overlayRef.current = new Overlay({
            element: tooltipRef.current,
            positioning: "bottom-center",
            offset: [0, -10],
            stopEvent: false
        })

        mapInstanceRef.current = new Map({
            target: mapRef.current,
            layers: [
                new TileLayer({ source: new OSM() }),
                new VectorLayer({
                    source: vectorSourceRef.current
                })
            ],
            view: new View({
                center: fromLonLat([10.4515, 51.1657]),
                zoom: 6
            }),
            overlays: [overlayRef.current]
        })

        mapInstanceRef.current.on("pointermove", (event) => {
            const feature = mapInstanceRef.current?.forEachFeatureAtPixel(
                event.pixel,
                (f) => f
            )

            if (feature) {
                const name = feature.get("name")
                const status = feature.get("status")
                if (tooltipRef.current) {
                    tooltipRef.current.innerHTML = `<b>${name}</b><br/>Status: ${status}`
                    tooltipRef.current.style.display = "block"
                }
                overlayRef.current?.setPosition(
                    (feature.getGeometry() as Point).getCoordinates()
                )
                if (mapRef.current) mapRef.current.style.cursor = "pointer"
            } else {
                if (tooltipRef.current) tooltipRef.current.style.display = "none"
                if (mapRef.current) mapRef.current.style.cursor = ""
            }
        })

        return () => {
            mapInstanceRef.current?.setTarget(undefined)
        }
    }, [])


    useEffect(() => {
        const source = vectorSourceRef.current

        robots.forEach((robot) => {
            const isSelected = robot.id === selectedRobotId
            const style = isSelected ? selectedStyle : defaultStyle

            const existing = source.getFeatureById(robot.id)

            if (existing) {
                const point = existing.getGeometry() as Point
                point.setCoordinates(fromLonLat([robot.lon, robot.lat]))
                existing.set("status", robot.status)
                existing.setStyle(style)
            } else {
                const feature = new Feature({
                    geometry: new Point(fromLonLat([robot.lon, robot.lat])),
                    name: robot.name,
                    status: robot.status
                })
                feature.setId(robot.id)
                feature.setStyle(style)
                source.addFeature(feature)
            }
        })
    }, [robots, selectedRobotId])

    return (
        <div style={{ position: "relative" }}>
            <div ref={mapRef} className='w-full h-[70vh]' />
            <div
                ref={tooltipRef}
                style={{ display: "none" }}
                className="absolute bg-white border border-gray-200 rounded px-3 py-1.5 text-xs pointer-events-none whitespace-nowrap shadow-md"
            />
        </div>
    )
}