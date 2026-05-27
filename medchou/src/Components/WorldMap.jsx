import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '../index.css';

// Custom marker icon
const customMarker = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/252/252025.png', // Replace with your custom icon URL
  iconSize: [30, 30], // Adjust the size as needed
  iconAnchor: [15, 45], // Adjust the anchor point
  popupAnchor: [0, -45],
});

// List of countries visited with their coordinates
const visitedCountries = [
  { name: 'Italy', coordinates: [41.8719, 12.5674] },
  { name: 'Portugal', coordinates: [39.3999, -8.2245] },
  { name: 'Spain', coordinates: [40.4637, -3.7492] },
  { name: 'France', coordinates: [46.6034, 1.8883] },
  { name: 'Hong Kong', coordinates: [22.3193, 114.1694] },
  { name: 'Japan', coordinates: [36.2048, 138.2529] },
  { name: 'Saudi Arabia', coordinates: [23.8859, 45.0792] },
  { name: 'Benin', coordinates: [9.3077, 2.3158] },
  { name: 'Togo', coordinates: [8.6195, 0.8248] },
  { name: 'Ghana', coordinates: [7.9465, -1.0232] },
  { name: 'Ivory Coast', coordinates: [7.5397, -5.5471] },
  { name: 'Mali', coordinates: [17.5707, -3.9962] },
  { name: 'Thailand', coordinates: [15.8700, 100.9925] },
  { name: 'Vietnam', coordinates: [14.0583, 108.2772] },
  { name: 'Cambodia', coordinates: [12.5657, 104.9900] },
  { name: 'Bosnia and Herzegovina', coordinates: [43.9159, 17.6791] },
  { name: 'Montenegro', coordinates: [42.7087, 19.3744] },
  { name: 'Albania', coordinates: [41.1533, 20.1683] },
  { name: 'North Macedonia', coordinates: [41.6086, 21.7453] },
  { name: 'Tunisia', coordinates: [33.8869, 9.5375] },
  { name: 'UAE', coordinates: [23.4241, 53.8478] },
  { name: 'India', coordinates: [20.5937, 78.9629] },
  { name: 'Nepal', coordinates: [28.3949, 84.1240] },
  { name: 'Senegal', coordinates: [14.4974, -14.4520] },
  { name: 'Mexico', coordinates: [23.6345, -102.5528] },
  { name: 'Mauritania', coordinates: [21.0079, -10.9408] },
  { name: 'USA', coordinates: [37.0902, -95.7129] },
  { name: 'Turkey', coordinates: [38.9637, 35.2433] },
  { name: 'Guatemala', coordinates: [15.7835, -90.2308] },
  { name: 'Egypt', coordinates: [26.8206, 30.8025] }
];

const WorldMap = () => {
  return (
    <div id='CountriesVisited' className='md:mt-8 h-[100vh] flex items-center flex-col justify-center gap-6 bg-gradient-to-b  pt-6 '>
      <p className="text-4xl md:text-6xl text-center  md:p-0 md:mt-20 luckiest-guy-regular text-black">
        My WORLD TOUR
      </p>
      <div className="map-container p-4 z-[1] w-full h-[700px] md:h-[700px] lg:h-[700px] xl:h-[700px] 2xl:h-[800px]">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          scrollWheelZoom={false}
          className="h-full w-full -mt-8 rounded-lg shadow-lg"
        >
          <TileLayer
            url="https://{s}.tile.jawg.io/jawg-terrain/{z}/{x}/{y}{r}.png?access-token=EPmaT2aayqarxUCc5goBl7fsu8DHtszsAszHWI4eCxhiSJ9sxU1500hSiFQXfC6v"
            attribution='<a href="https://www.jawg.io" target="_blank">© Jawg</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap</a> contributors'
          />
          {visitedCountries.map((country, idx) => (
            <Marker key={idx} position={country.coordinates} icon={customMarker}>
              <Popup>{country.name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default WorldMap;
