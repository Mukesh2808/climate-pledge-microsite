// Google Sheets API Configuration
const SHEET_API_URL = 'https://sheet2api.com/v1/b5628LDES5KT/climate-action-pledges'; // Replace with your Sheet2API endpoint

// Submit data to Google Sheets
async function submitToGoogleSheets(data) {
    // Method 1: Using Sheet2API (Recommended)
    const response = await fetch(SHEET_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            Name: data.name,
            Email: data.email,
            Mobile: data.mobile,
            State: data.state,
            Profile: data.profile,
            Commitments: data.commitments.join(', '),
            'Love Rating': data.loveRating,
            Date: data.date,
            Timestamp: data.timestamp
        })
    });
    
    if (!response.ok) {
        throw new Error('Failed to submit to Google Sheets');
    }
    
    return await response.json();
}

// Fetch pledge data from Google Sheets
async function fetchPledgeData() {
    try {
        const response = await fetch(SHEET_API_URL);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching pledge data:', error);
        return [];
    }
}

// Alternative: Google Apps Script Web App method
// If you prefer using Google Apps Script instead of Sheet2API

/*
// In Google Sheets, create this Apps Script:

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    data.Name,
    data.Email,
    data.Mobile,
    data.State,
    data.Profile,
    data.Commitments,
    data['Love Rating'],
    data.Date,
    data.Timestamp
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({success: true}))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  var jsonData = [];
  
  for (var i = 1; i < data.length; i++) {
    jsonData.push({
      name: data[i][0],
      email: data[i][1],
      mobile: data[i][2],
      state: data[i][3],
      profile: data[i][4],
      commitments: data[i][5],
      loveRating: data[i][6],
      date: data[i][7]
    });
  }
  
  return ContentService.createTextOutput(JSON.stringify(jsonData))
    .setMimeType(ContentService.MimeType.JSON);
}
*/
