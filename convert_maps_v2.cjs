const shapefile = require('shapefile');
const fs = require('fs');
const path = require('path');

async function convert() {
    try {
        console.log('Reading files...');
        const shpPath = path.join(__dirname, 'mentahan/mentahan.shp');
        const dbfPath = path.join(__dirname, 'mentahan/mentahan.dbf');

        console.log('Converting...');
        const geojson = await shapefile.read(shpPath, dbfPath);

        console.log('Writing GeoJSON...');
        const outputPath = path.join(__dirname, 'database/seeders/data/regions.geojson');

        const dir = path.dirname(outputPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(outputPath, JSON.stringify(geojson, null, 2));
        console.log('Success! GeoJSON saved to:', outputPath);
    } catch (error) {
        console.log('Error:', error.message);
        process.exit(1);
    }
}

convert();
