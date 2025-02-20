import axios from "axios";

export const helperConvertArrayToRowData = (inputArray) => {
  return inputArray.map((row) => ({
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
