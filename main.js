const fs = require('fs');

const filePath = process.argv[2];

fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) {
    console.error(`Error reading file ${filePath}: ${err}`);
    return;
  }

  try {
    const jsonData = JSON.parse(data);
    // TODO: Perform error handling for invalid file format and missing data

     if (!jsonData.name || !jsonData.age) {
      console.error("Error: Missing required data in JSON file.");
      return;
    }

     console.log("Valid JSON file read successfully:", jsonData);

     
  } catch (err) {
    console.error('Invalid JSON file format. Please provide a valid JSON file.');
  }
});
