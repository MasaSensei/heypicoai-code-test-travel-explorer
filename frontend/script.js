async function searchPlaces() {
  const prompt = document.getElementById("prompt").value;
  if (!prompt) return alert("Please enter a prompt!");

  const res = await fetch(
    `http://127.0.0.1:8000/search_places?prompt=${encodeURIComponent(prompt)}`,
  );
  const data = await res.json();

  const container = document.getElementById("results");
  container.innerHTML = "";

  if (data.places.length === 0) {
    container.innerHTML = `<p class="text-gray-500 text-center">No results found.</p>`;
    return;
  }

  data.places.forEach((place) => {
    const div = document.createElement("div");
    div.className =
      "bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-200 ease-in-out mb-4";

    div.innerHTML = `
  <div class="flex flex-col md:flex-row gap-4">
    <div class="flex-1">
      <h3 class="text-xl font-semibold text-gray-800 mb-1">📍 ${place.name}</h3>
      <p class="text-gray-600 mb-1">Lat: ${place.lat}, Lon: ${place.lon}</p>
      <a href="${place.osm_link}" target="_blank" class="text-blue-500 hover:underline">
        View on Map
      </a>
    </div>
    <div class="flex-1">
      <iframe 
        width="100%" 
        height="200" 
        class="rounded-md border" 
        src="https://www.openstreetmap.org/export/embed.html?bbox=${place.lon},${place.lat},${place.lon},${place.lat}&layer=mapnik">
      </iframe>
    </div>
  </div>
`;

    container.appendChild(div);
  });
}
