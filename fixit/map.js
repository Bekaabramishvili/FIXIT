navigator.geolocation.getCurrentPosition(pos=>{

let userLat=pos.coords.latitude
let userLng=pos.coords.longitude

let map=L.map('map')
.setView([userLat,userLng],12)

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
).addTo(map)

L.marker([userLat,userLng])
.addTo(map)
.bindPopup("თქვენ აქ ხართ")

workers.forEach(w=>{

L.marker([w.lat,w.lng])
.addTo(map)
.bindPopup(w.name+" - "+w.job)

})

})