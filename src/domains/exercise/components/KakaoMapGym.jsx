import { Map, MapMarker } from "react-kakao-maps-sdk";
import { useEffect, useState } from "react";

export default function KakaoMapGym({ gyms, center, onLoad, searchTrigger, onSearchStart, onSearchEnd, onGymsFound }) {
  const [map, setMap] = useState();
  const [markers, setMarkers] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    if (map && onLoad) {
      onLoad(map); // Map 객체가 생성되면 onLoad 콜백 호출
    }
  }, [map, onLoad]);

  useEffect(() => {
    if (!map || !searchTrigger) return;

    onSearchStart();
    const ps = new window.kakao.maps.services.Places();
    const location = new window.kakao.maps.LatLng(center.lat, center.lng);

    ps.keywordSearch("헬스장", (data, status) => {
        if (status === window.kakao.maps.services.Status.OK) {
            onGymsFound(data); // Pass results to parent
            setMarkers(data); // Set markers for this component
        } else {
            alert("헬스장 검색에 실패했습니다.");
            onGymsFound([]); // Pass empty array on failure
        }
        onSearchEnd();
    }, {
        location: location,
        radius: 2000
    });

  }, [map, searchTrigger, center, onGymsFound, onSearchStart, onSearchEnd]); // Rerun when map is ready or search is triggered

  return (
    <Map
      center={{ lat: center.lat, lng: center.lng }}
      style={{ width: "100%", height: "400px", borderRadius: "8px", marginTop: "1rem" }}
      level={3}
      onCreate={setMap} // Map이 준비되면 setMap을 호출하여 map 상태를 설정합니다.
    >
      {markers.map((gym) => (
        <MapMarker
          key={gym.id}
          position={{ lat: gym.y, lng: gym.x }}
          onMouseOver={() => setHoveredId(gym.id)}
          onMouseOut={() => setHoveredId(null)}
        >
          {hoveredId === gym.id && (
            <div style={{ padding: "5px", fontSize: "12px" }}>{gym.place_name}</div>
          )}
        </MapMarker>
      ))}
    </Map>
  );
}
