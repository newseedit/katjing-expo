import fs from 'fs';
let csvFile = fs.readFileSync('translations.csv');
csvFile = csvFile.toString().replace(/[\r]/g, '');
var array = csvFile.split('\n');
let result = [];
let headers = array[0].split(';');
for (let i = 1; i < headers.length; i++) {
  result.push({});
}
for (let i = 1; i < array.length; i++) {
  let values = array[i].split(';');
  for (let j = 1; j < headers.length; j++) {
    if (values[j]) result[j - 1][values[0]] = values[j];
  }
}
console.log('translation result: ', result);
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