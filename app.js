var map = L.map('map').setView([11.3410, 77.7172], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
maxZoom: 19
}).addTo(map);

map.on('click', function(e){
L.marker(e.latlng).addTo(map)
.bindPopup("Hot Spot Reported")
.openPopup();
});
