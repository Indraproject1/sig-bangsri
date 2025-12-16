const shp = require('shpjs');
const fs = require('fs');
const path = require('path');

async function convert() {
    try {
        console.log('Reading files...');
        const shpBuffer = fs.readFileSync(path.join(__dirname, 'mentahan/mentahan.shp'));
        const dbfBuffer = fs.readFileSync(path.join(__dirname, 'mentahan/mentahan.dbf'));

        console.log('Parsing Shapefile...');
        // shp.parseShp returns geometries, shp.parseDbf returns attributes
        // shp.combine combines them into a FeatureCollection
        const geometries = shp.parseShp(shpBuffer);
        const attributes = shp.parseDbf(dbfBuffer);

        const geojson = shp.combine([geometries, attributes]);

        console.log('Writing GeoJSON...');
        const outputPath = path.join(__dirname, 'database/seeders/data/regions.geojson');
        fs.writeFileSync(outputPath, JSON.stringify(geojson, null, 2));

        console.log('Success! GeoJSON saved to:', outputPath);
    } catch (error) {
        console.error('Error converting shapefile:', error);
        console.error('Stack:', error.stack);
        process.exit(1);
    }
}

console.log('shpjs exports:', Object.keys(shp));
convert();
