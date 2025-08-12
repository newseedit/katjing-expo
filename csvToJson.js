import fs from 'fs';
import { execSync } from 'child_process';
let csvFile = fs.readFileSync('translations.csv');
csvFile = csvFile.toString().replace(/[\r]/g, '');
var translationFile = csvFile.split('\n');
let result = [];

// First line contains the language headers
let headers = translationFile[0].split(';');
for (let i = 1; i < headers.length; i++) {
  // foreach language, create an empty object in the result
  result.push({});
}

// Go through each line of the CSV file
for (let i = 1; i < translationFile.length; i++) {
  let values = translationFile[i].split(';');
  if (values[0] === '') continue; // skip empty lines

  // TODO: cleanup translations.csv to remove empty lines
  // check if the first value exists in any of the files in the folder using grep
  try {
    const grepResult = execSync(`grep -r --exclude-dir=./src/services/lang/ "${values[0]}" ./src`, { encoding: 'utf-8' });
    if (!grepResult) {
      console.error(`No matches found for "${values[0]}" in the source files.`);
      continue; // skip if not found
    }
  } catch (err) {
    // TODO: Figure out why this is an error?
    // No match found, not a real error
    console.log(`No matches found for "${values[0]}"`);
    continue; // skip if not found
  }

  // for each language, assign the value to the corresponding header
  for (let j = 1; j < headers.length; j++) {
    // assign the value to the corresponding header
    if (values[j]) result[j - 1][values[0]] = values[j];
  }
}

// write the result to the files in the src/services/lang folder
for (let i = 0; i < headers.length - 1; i++) {
  let json = JSON.stringify(result[i], null, 2);
  if (headers[i + 1] === 'SV') {
    fs.writeFileSync('./src/services/lang/sv.json', json);
  } else if (headers[i + 1] === 'EN') {
    fs.writeFileSync('./src/services/lang/en.json', json);
  } else if (headers[i + 1] === 'DK') {
    fs.writeFileSync('./src/services/lang/dk.json', json);
  } else if (headers[i + 1] === 'FI') {
    fs.writeFileSync('./src/services/lang/fi.json', json);
  }
}