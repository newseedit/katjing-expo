import React, { useState } from 'react';
import { View, Button, Alert } from 'react-native';
import { authorize } from 'react-native-app-auth';
import { google } from 'googleapis';
import RNFS from 'react-native-fs';

const GoogleDriveUpload = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const authenticate = async () => {
    try {
      const authConfig = {
        clientId: '503987732124-2g4gm2ou3klb9qmvtimfhv3c45h54v5b.apps.googleusercontent.com',
        redirectUrl: 'se.newseed.katjing:/oauthredirect',
        scopes: ['https://www.googleapis.com/auth/drive.file'],
        serviceConfiguration: {
          authorizationEndpoint: 'https://accounts.google.com/o/oauth2/auth',
          tokenEndpoint: 'https://oauth2.googleapis.com/token',
        },
      };

      const authState = await authorize(authConfig);
      setIsAuthenticated(true);
      console.log(authState);
    } catch (error) {
      console.error('Authentication error:', error);
      Alert.alert('Authentication failed. Check console for details.');
    }
  };

  const uploadSpreadsheet = async () => {
    try {
      const filePath = '/path/to/your/spreadsheet.xlsx'; // Replace with the actual path to your spreadsheet
      const fileContents = await RNFS.readFile(filePath, 'base64');

      const auth = new google.auth.OAuth2({
        clientId: 'YOUR_CLIENT_ID',
        clientSecret: 'YOUR_CLIENT_SECRET',
        redirectUri: 'YOUR_REDIRECT_URL',
      });

      // Set the access token obtained during authentication
      auth.setCredentials({
        access_token: 'ACCESS_TOKEN', // Replace with the access token obtained during authentication
      });

      const drive = google.drive({ version: 'v3', auth });

      // Upload the file to Google Drive
      const uploadResponse = await drive.files.create({
        requestBody: {
          name: 'MySpreadsheet.xlsx', // Replace with your desired file name
          mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          parents: ['folderId'], // Replace with the folder ID where you want to upload the file
        },
        media: {
          body: fileContents,
        },
      });

      console.log(uploadResponse.data);

      Alert.alert('Upload successful!');
    } catch (error) {
      console.error('Error uploading spreadsheet:', error);
      Alert.alert('Upload failed. Check console for details.');
    }
  };

  return (
    <View>
      <Button title={isAuthenticated ? 'Upload Spreadsheet' : 'Authenticate'} onPress={isAuthenticated ? uploadSpreadsheet : authenticate} />
    </View>
  );
};

export default GoogleDriveUpload;
