// Expo SDK 54 still pipes templates into tar 7. tar 8 takes an async input
// iterable and returns a Promise. Keep Expo's entry renaming and checksum,
// and fail the install if the pinned CLI changes underneath this adapter.
// Remove with the tar override once the SDK supports tar 8 natively.
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const expo = createRequire(require.resolve('expo/package.json'));
const cli = expo.resolve('@expo/cli/package.json');
const cliRequire = createRequire(cli);
if (!cliRequire('tar/package.json').version.startsWith('8.')) throw Error('Expected tar 8 for Expo CLI');
const file = path.join(path.dirname(cli), 'build/src/utils/npm.js');
const source = fs.readFileSync(file, 'utf8');
const original = `    const transformStream = new (_stream()).PassThrough();
    transformStream.on('data', (chunk)=>{
        hash.update(chunk);
    });
    await pipeline(stream, transformStream, (0, _tar().extract)({`;
const replacement = `    async function* templateBytes() {
        for await (const chunk of stream) {
            hash.update(chunk);
            yield chunk;
        }
    }
    await (0, _tar().extract)({
        input: templateBytes(),`;
if (!source.includes(replacement)) {
  const end = '    }, fileList));';
  if (!source.includes(original) || source.split(end).length !== 2) {
    throw Error('Expo CLI changed. Check tar compatibility before prebuilding.');
  }
  fs.writeFileSync(file, source.replace(original, replacement).replace(end, '    }, fileList);'));
}
