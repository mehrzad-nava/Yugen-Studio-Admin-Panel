import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapClickHandler = ({ onChange }) => {
  useMapEvents({
    click: (e) => {
      onChange(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
};

const BuildingMap = ({ latitude, longitude, editable = false, onChange }) => {
  const hasPosition = latitude && longitude;
  const position = hasPosition
    ? [Number(latitude), Number(longitude)]
    : [36.5659, 53.0586];

  return (
    <div dir="ltr">
      <MapContainer
        center={position}
        zoom={14}
        style={{ height: "300px", width: "100%" }}
        className="rounded"
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {hasPosition && <Marker position={position} />}
        {editable && <MapClickHandler onChange={onChange} />}
      </MapContainer>
    </div>
  );
};

export default BuildingMap;
