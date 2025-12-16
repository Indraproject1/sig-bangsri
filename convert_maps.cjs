const shp = require('shpjs');
const fs = require('fs');
const path = require('path');

console.log('shp type:', typeof shp);
console.log('shp keys:', Object.keys(shp));

async function convert() {
    try {
        console.log('Reading files...');
        const shpPath = path.join(__dirname, 'mentahan/mentahan.shp');
        const dbfPath = path.join(__dirname, 'mentahan/mentahan.dbf');

        const shpBuffer = fs.readFileSync(shpPath);
        const dbfBuffer = fs.readFileSync(dbfPath);

        console.log('Parsing Shapefile...');

        // Check if parseShp exists
        if (shp.parseShp) {
            console.log('Using shp.parseShp');
            const geometries = shp.parseShp(shpBuffer);
            const attributes = shp.parseDbf(dbfBuffer);
            const geojson = shp.combine([geometries, attributes]);
            save(geojson);
        } else {
            console.log('shp.parseShp not found. Trying shp(shpBuffer)...');
            const geojson = await shp(shpBuffer);
            save(geojson);
        }

    } catch (error) {
        console.log('Error:', error.message);
        process.exit(1);
    }
}

function save(geojson) {
    console.log('Writing GeoJSON...');
    const outputPath = path.join(__dirname, 'database/seeders/data/regions.geojson');

    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(outputPath, JSON.stringify(geojson, null, 2));
    console.log('Success! GeoJSON saved to:', outputPath);
}

convert();
