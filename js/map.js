document.addEventListener(
    'DOMContentLoaded',
    () => {

        const mapElement =
            document.getElementById('map');

        if (!mapElement) return;

        const map = L.map('map').setView(
            [51.10058, 17.09906],
            15
        );

        L.tileLayer(
            'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
                attribution:
                    '&copy; OpenStreetMap'
            }
        ).addTo(map);

        L.marker(
            [51.10058, 17.09906]
        ).addTo(map);
    }
);
