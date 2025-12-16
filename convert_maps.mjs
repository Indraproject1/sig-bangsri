import shp from 'shpjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('shp type:', typeof shp);
if (typeof shp === 'object') {
    console.log('shp keys:', Object.keys(shp));
}

async function convert() {
    try {
        console.log('Reading files...');
        const shpPath = path.join(__dirname, 'mentahan/mentahan.shp');
        const dbfPath = path.join(__dirname, 'mentahan/mentahan.dbf');

        const shpBuffer = fs.readFileSync(shpPath);
        const dbfBuffer = fs.readFileSync(dbfPath);

        console.log('Parsing Shapefile...');

        // Try to access parseShp from default export or named export
        let parseShp = shp.parseShp;
        let parseDbf = shp.parseDbf;
        let combine = shp.combine;

        if (!parseShp) {
            console.log('parseShp not found on default export. Trying to import named exports...');
            // This part is tricky in ESM dynamic import, but let's assume if it's not on default, we might be stuck.
            // But let's check if shp is a function and has properties.
        }

        if (typeof shp === 'function') {
            console.log('shp is a function. Checking properties...');
            console.log('shp properties:', Object.keys(shp));
        }

        if (!parseShp) {
            throw new Error('Cannot find parseShp function');
        }

        const geometries = parseShp(shpBuffer);
        const attributes = parseDbf(dbfBuffer);

        const geojson = combine([geometries, attributes]);

        console.log('Writing GeoJSON...');
        const outputPath = path.join(__dirname, 'database/seeders/data/regions.geojson');

        const dir = path.dirname(outputPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(outputPath, JSON.stringify(geojson, null, 2));

        console.log('Success! GeoJSON saved to:', outputPath);
    } catch (error) {
        console.log('Error converting shapefile:', error.message);
        console.log('Full Error:', JSON.stringify(error, Object.getOwnPropertyNames(error)));
        process.exit(1);
    }
}

convert();
