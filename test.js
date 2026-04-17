const AnimkuApi = require('./animku');

async function main() {
    const args = process.argv.slice(2);
    const cmd = args[0] ? args[0].toLowerCase() : 'help';

    if (cmd === 'help') {
        console.log(`
Usage: node test.js <command> [params]

Commands:
  home                     - Get home data
  detail <slug>            - Get anime detail
  watch <slug>             - Get watch/stream link
  genre <slug> [page]      - Get anime by genre
  search <query> [page]    - Search anime
  director <slug> [page]   - Get anime by director
  producer <slug> [page]   - Get anime by producer
  studio <slug> [page]     - Get anime by studio
  season <slug>            - Get anime by season
  cast <slug> [page]       - Get anime by cast

Example:
  node test.js search "one piece" 2
  node test.js detail one-piece
        `);
        return;
    }

    try {
        let result;
        const p1 = args[1];
        const p2 = args[2] || 1;

        console.log(`Executing request for: ${cmd}...`);

        switch (cmd) {
            case 'home':
                result = await AnimkuApi.getHome();
                break;
            case 'detail':
                if (!p1) return console.error('Error: Slug required. Usage: node test.js detail <slug>');
                result = await AnimkuApi.getDetail(p1);
                break;
            case 'watch':
                if (!p1) return console.error('Error: Slug required. Usage: node test.js watch <slug>');
                result = await AnimkuApi.getWatch(p1);
                break;
            case 'genre':
                if (!p1) return console.error('Error: Slug required. Usage: node test.js genre <slug> [page]');
                result = await AnimkuApi.getGenre(p1, p2);
                break;
            case 'search':
                if (!p1) return console.error('Error: Query required. Usage: node test.js search <query> [page]');
                result = await AnimkuApi.search(p1, p2);
                break;
            case 'director':
                if (!p1) return console.error('Error: Slug required. Usage: node test.js director <slug> [page]');
                result = await AnimkuApi.getDirector(p1, p2);
                break;
            case 'producer':
                if (!p1) return console.error('Error: Slug required. Usage: node test.js producer <slug> [page]');
                result = await AnimkuApi.getProducer(p1, p2);
                break;
            case 'studio':
                if (!p1) return console.error('Error: Slug required. Usage: node test.js studio <slug> [page]');
                result = await AnimkuApi.getStudio(p1, p2);
                break;
            case 'season':
                if (!p1) return console.error('Error: Slug required. Usage: node test.js season <slug>');
                result = await AnimkuApi.getSeason(p1);
                break;
            case 'cast':
                if (!p1) return console.error('Error: Slug required. Usage: node test.js cast <slug> [page]');
                result = await AnimkuApi.getCast(p1, p2);
                break;
            default:
                console.log(`Unknown command: ${cmd}. Use "node test.js help" to see available commands.`);
                return;
        }

        console.log('--- Result ---');
        console.log(JSON.stringify(result, null, 2));
        console.log('--- End of Result ---');

    } catch (error) {
        console.error('An error occurred during execution:');
        console.error(error);
    }
}

main();
