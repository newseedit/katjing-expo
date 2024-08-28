import axios from 'axios';

export const helperConvertArrayToRowData = (inputArray) => {
  return inputArray.map((row) => ({
    values: [...row].map((cellValue) => ({
      userEnteredValue: { 
        [typeof cellValue === 'number' ? 'numberValue' : 'stringValue']: String(cellValue) 
      },
    })),
  }));
};

export const uploadSpreadsheet = async (accessToken, jsonData) => {
  try {
    // format the array as rowData to sheets
    rowData = helperConvertArrayToRowData(jsonData);

    const spreadsheetData = {
      properties: {
        title: `Katjing ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
      },
      sheets: [
        {
          data: [
            {
              rowData,
            }
          ]
        }
      ]
    };

    const response = await axios.post(
      'https://sheets.googleapis.com/v4/spreadsheets',
      spreadsheetData,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const spreadsheetId = response.data.spreadsheetId;
    return spreadsheetId;

  } catch (error) {
    console.error('Error uploading spreadsheet:', error);
    return null;
  }
};

