import axios from "axios";

export const helperConvertArrayToRowData = (inputArray) => {
  return inputArray.map((row) => ({
    values: row.map((cellValue) => {
      if (cellValue === undefined || cellValue === null) {
        return { userEnteredValue: { stringValue: '' } }; // Handle undefined or null values
      }
      return {
        userEnteredValue: {
          [typeof cellValue === 'number' ? 'numberValue' : 'stringValue']: String(cellValue),
        },
      };
    }),
    values: [...row].map((cellValue) => ({
      userEnteredValue: {
        [typeof cellValue === "number" ? "numberValue" : "stringValue"]:
          String(cellValue),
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
            },
          ],
        },
      ],
    };

    const response = await axios.post(
      "https://sheets.googleapis.com/v4/spreadsheets",
      spreadsheetData,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

     const spreadsheetId = response.data.spreadsheetId;
     return spreadsheetId;

  } catch (error) {
    console.error("Error uploading spreadsheet:", error);
    return null;
  }
};





/* 
 * UNUSED! Kept in case it is needed but can probably be removed. 
 * Advanced Google Sheet handling should be done in the future web 
 * service and not in the app.
 */
/*





// Fetch all the spreadsheets white Katjing in the mane
export const fetchSpreadsheets = async (accessToken) => {
  try {
    const response = await axios.get(
      "https://www.googleapis.com/drive/v3/files",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
          q: "mimeType='application/vnd.google-apps.spreadsheet' and name contains 'Katjing'",
          fields: "files(id, name, modifiedTime)",
        },
      }
    );

    return response.data.files;
  } catch (error) {
    console.error("Error fetching Katjing spreadsheets:", error);
    return [];
  }
};

// Fetches the data of the given sheed ID
export const fetchSheetData = async (accessToken, spreadsheetId) => {
  try {
    const response = await axios.get(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
          includeGridData: true,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(`Error fetching data for spreadsheet ID ${spreadsheetId}:`, error);
    return null;
  }
};

export const createSpreadsheet = async (accessToken) => {
  // how to add the values to the spreadsheet data that the Product is showed on app or not
  const createSpreadsheetData = {

    properties: {
      title: `KatjingVaror ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
    },
    sheets: [
      {
        data: [
          {
            rowData: [
              {
                values: [
                  {
                    userEnteredValue: { stringValue: "Product" },
                  },
                  {
                    userEnteredValue: { stringValue: "Price" },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  try {
   
    const response = await fetch("https://sheets.googleapis.com/v4/spreadsheets/", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(createSpreadsheetData),
    });

    const data = await response.json();
    // save the spreadsheet id to the state
    
    return data.spreadsheetId;
     
  } catch (error) {
    console.error('Error creating spreadsheet:', error);
    return null;
  }
};


export const getSheetName = async (spreadsheetId, accessToken) => {
  try {
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    
    if (response.ok) {
      const sheetName = data.sheets[0].properties.title; // Get the first sheet name
      console.log("Sheet Name:", sheetName);
      return sheetName;
    } else {
      console.error("Failed to fetch sheet name:", data);
      return "Sheet1"; // Default fallback
    }
  } catch (error) {
    console.error("Error fetching sheet name:", error);
    return "Sheet1"; // Default fallback
  }
};

export const fetchSpreadsheetData = async (spreadsheetId, accessToken) => {
  try {
    const sheetName = await getSheetName(spreadsheetId, accessToken); // Get correct sheet name
    const sheetRange = `${sheetName}!A1:C` // Use the correct sheet name dynamically

    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(sheetRange)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      console.log("Fetched spreadsheet data:", data.values);
      return data.values;
    } else {
      console.error("Failed to fetch spreadsheet data:", data);
    }
  } catch (error) {
    console.error("Error fetching spreadsheet data:", error);
    return null;
  }
};

export const findSpreadsheetByName = async (namePrefix, accessToken) => {
  try {
    const response = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=name contains '${namePrefix}' and mimeType='application/vnd.google-apps.spreadsheet'&fields=files(id, name)`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
      }
    );

    const data = await response.json();
    return data.files.length > 0 ? data.files[0] : null; // Return first matching spreadsheet
  } catch (error) {
    console.error("Error finding spreadsheet:", error);
    return null;
  }
};

export const checkSheetExists = async (spreadsheetId, sheetName, accessToken) => {
  try {
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets(properties(title))`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );
    const data = await response.json();
    return data.sheets.some(sheet => sheet.properties.title === sheetName);
  } catch (error) {
    console.error("Error checking sheet:", error);
    return false;
  }
};

export const createNewSheet = async (spreadsheetId, sheetName, accessToken) => {
  try {
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          requests: [
            {
              addSheet: {
                properties: {
                  title: sheetName,
                },
              },
            },
          ],
        }),
      }
    );
    return response.ok;
  } catch (error) {
    console.error("Error creating sheet:", error);
    return false;
  }
};

export const uploadSpreadsheetData = async (spreadsheetId, sheetName, data, accessToken) => {
  try {
    const range = `${sheetName}!A1`; 
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?valueInputOption=RAW`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ values: data }),
      }
    );
    return response.ok;
  } catch (error) {
    console.error("Error uploading data:", error);
    return false;
  }
};
*/
/* END UNUSED */