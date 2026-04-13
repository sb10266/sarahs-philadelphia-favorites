   mapboxgl.accessToken = 'pk.eyJ1Ijoic2IxMDI2NiIsImEiOiJjbW50MmFlMmMwanI1MnJvaDZkeTFhZHZpIn0.IHFtEz4zmHbk8O5UvV0Dcg';
   const map = new mapboxgl.Map({
       container: 'map-container',
       style: 'mapbox://styles/mapbox/standard',
       config: {
           basemap: {
               lightPreset: "night",
               theme: "faded"
           }
       },
       projection: 'globe', // display the map as a globe
       zoom: 10.64, // initial zoom level, 0 is the world view, higher values zoom in
       center: [-75.16071, 39.98169] // center the map on this longitude and latitude, LONG LAT FORMAT BUT MOST THINGS USE LAT LONG SO REMEMBER TO SWITCH to long lat from lat long
   }
)


// Add zoom and rotation controls to the map.
   map.addControl(new mapboxgl.NavigationControl())




const phillydata = [
{
  "popup_note": "Try to sit outside if you can. ",
  "philly_place": "Parc",
  "longitude": -75.17063,
  "latitude": 39.94922,
  "dollar sign": "$$$"
},
{
  "popup_note": "Fun spot, good for brunch or dinner.",
  "philly_place": "Bud & Marilyn's",
  "longitude": -75.16208,
  "latitude": 39.94778,
  "dollar sign": "$$"
},
{
  "popup_note": "Best cheesesteak in phily. Cash only!",
  "philly_place": "Dalessandro's Steaks",
  "longitude": -75.20599,
  "latitude": 40.02952,
  "dollar sign": "$"
},
{
  "popup_note": "Also an amazing cheesesteak option. ",
  "philly_place": "Jim's South St.",
  "longitude": -75.14932,
  "latitude": 39.9415,
  "dollar sign": "$"
},
{
  "popup_note": "It's a restaurant on a boat.",
  "philly_place": "Moshulu",
  "longitude": -75.14134,
  "latitude": 39.94231,
  "dollar sign": "$$$"
},
{
  "popup_note": "Great value tasting menu, fun Asian-fusion food.",
  "philly_place": "Sampan",
  "longitude": -75.16223,
  "latitude": 39.94954,
  "dollar sign": "$$"
},
{
  "popup_note": "Regularly named one of the top restaurants in Philly. It's on the Michelin guide!",
  "philly_place": "Suraya",
  "longitude": -75.13398,
  "latitude": 39.97372,
  "dollar sign": "$$$"
},
{
  "popup_note": "Has won a James Beard Award!",
  "philly_place": "Fork",
  "longitude": -75.14611,
  "latitude": 39.95,
  "dollar sign": "$$$"
},
{
  "popup_note": "They have every food you could possibly want here and it's all good.",
  "philly_place": "Reading Terminal Market",
  "longitude": -75.15913,
  "latitude": 39.95324,
  "dollar sign": "$"
},
{
  "popup_note": "You can watch them hand pull the noodles!",
  "philly_place": "Nan Zhou Hand Drawn Noodle House",
  "longitude": -75.15684,
  "latitude": 39.95525,
  "dollar sign": "$"
},
{
  "popup_note": "Incredible food, service, and ambiance. You must get the hashbrowns for your table and the truffle butter add-on for your steak.",
  "philly_place": "Butcher and Singer",
  "longitude": -75.16625,
  "latitude": 39.94899,
  "dollar sign": "$$$"
},
{
  "popup_note": "Great for lunch.",
  "philly_place": "Sabrina's Cafe",
  "longitude": -75.17738,
  "latitude": 39.94527,
  "dollar sign": "$"
},
{
  "popup_note": "There are pictures of dogs everywhere. ",
  "philly_place": "White Dog Cafe University City",
  "longitude": -75.19295,
  "latitude": 39.95356,
  "dollar sign": "$$"
},
{
  "popup_note": "Best scrapple ever. Cash only!",
  "philly_place": "Sulimay's Restaurant",
  "longitude": -75.12587,
  "latitude": 39.97147,
  "dollar sign": "$"
},
{
  "popup_note": "Go-to breakfast spot, been around for 75+ years. Cash only!",
  "philly_place": "Bob's Diner",
  "longitude": -75.21426,
  "latitude": 40.03292,
  "dollar sign": "$"
},
{
  "popup_note": "You can't go wrong with any of the momos. ",
  "philly_place": "White Yak",
  "longitude": -75.21586,
  "latitude": 40.03376,
  "dollar sign": "$"
},
{
  "popup_note": "If you like really thin-crust, Neopolitan style pizza with interesting toppings, you'll like this. ",
  "philly_place": "In Riva",
  "longitude": -75.19237,
  "latitude": 40.00786,
  "dollar sign": "$"
},
{
  "popup_note": "Must get the soup dumplings.",
  "philly_place": "Dim Sum Garden",
  "longitude": -75.15694,
  "latitude": 39.95521,
  "dollar sign": "$"
},
{
  "popup_note": "Amazing baked goods. Ice cream is expensive but they're generous with scoops. ",
  "philly_place": "Bredenbeck's Bakery",
  "longitude": -75.20248,
  "latitude": 40.07261,
  "dollar sign": "$$"
},
{
  "popup_note": "Good burger, great people watching.",
  "philly_place": "Rouge",
  "longitude": -75.17062,
  "latitude": 39.94966,
  "dollar sign": "$$"
},
{
  "popup_note": "Classic, old-fashioned Italian spot. Cash only!",
  "philly_place": "Ralph's Italian Restaurant",
  "longitude": -75.15785,
  "latitude": 39.94007,
  "dollar sign": "$$"
},
{
  "popup_note": "Live opera performances.",
  "philly_place": "The Victor Café",
  "longitude": -75.16633,
  "latitude": 39.93162,
  "dollar sign": "$$$"
}
]




function getMarkerColor(priceTier) {
   switch (priceTier) {
       case '$':
           return '#2ecc71' // green for inexpensive
       case '$$':
           return '#f31295' // pink for midrange
       case '$$$':
           return '#c23ce7' // purple for expensive
   }
}


phillydata.forEach(philly_place => {
   const markerColor = getMarkerColor(philly_place['dollar sign'])


   const popupHtml = `
       <div>
           <strong>${philly_place.philly_place}</strong><br>
           ${philly_place.popup_note}
       </div>
   `


   const marker = new mapboxgl.Marker({ color: markerColor })
       .setLngLat([philly_place.longitude, philly_place.latitude])
       .setPopup(
           new mapboxgl.Popup({ offset: 25})
           .setHTML(popupHtml))
       .addTo(map)
})


// coded by hand, used the VS AI integration at the end to change marker colors, add the restaurant name, and add a legend
