// Library Management System - Google Apps Script Backend
// ----------------------------------------------------
// Deployment Instructions:
// 1. Open your Google Sheet.
// 2. Go to Extensions > Apps Script.
// 3. Paste this code.
// 4. Create 4 sheets named EXACTLY: 'Books', 'Members', 'IssuedBooks', 'Carousel'.
// 5. Click Deploy > New Deployment.
// 6. Select Type: Web App.
// 7. Execute as: Me.
// 8. Who has access: Anyone.
// 9. Copy the Web App URL and paste it into the frontend's api.js file.

const SPREADSHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId(); // Uses the attached spreadsheet

function doGet(e) {
  return handleRequest(e, 'GET');
}

function doPost(e) {
  return handleRequest(e, 'POST');
}

function handleRequest(e, method) {
  try {
    const action = e.parameter.action;
    
    if (method === 'GET') {
      if (action === 'getBooks') return getSheetData('Books');
      if (action === 'getMembers') return getSheetData('Members');
      if (action === 'getIssuedBooks') return getSheetData('IssuedBooks');
      if (action === 'getCarousel') return getSheetData('Carousel');
      if (action === 'getDashboardStats') return getDashboardStats();
    } 
    
    if (method === 'POST') {
      const data = JSON.parse(e.postData.contents);
      if (action === 'adminLogin') {
        if (data.password === 'admin123') { // You can change this passcode
          return jsonResponse({ success: true, message: 'Login successful' });
        } else {
          return jsonResponse({ error: 'Invalid admin passcode' }, 401);
        }
      }
      
      if (action === 'addBook') return addRow('Books', data);
      if (action === 'editBook') return editRow('Books', data, 0); // Assuming col 0 is ID
      if (action === 'deleteBook') return deleteRow('Books', data.id, 0);
      
      if (action === 'addMember') return addRow('Members', data);
      if (action === 'editMember') return editRow('Members', data, 0);
      if (action === 'deleteMember') return deleteRow('Members', data.id, 0);
      
      if (action === 'issueBook') return issueBook(data);
      if (action === 'returnBook') return returnBook(data);
      
      if (action === 'addCarousel') return addRow('Carousel', data);
      if (action === 'editCarousel') return editRow('Carousel', data, 0);
      if (action === 'deleteCarousel') return deleteRow('Carousel', data.id, 0);
    }
    
    return jsonResponse({ error: 'Invalid action or method' }, 400);
    
  } catch (error) {
    return jsonResponse({ error: error.message }, 500);
  }
}

// --- Generic Helper Functions ---

function getSheetData(sheetName) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(sheetName);
  if (!sheet) return jsonResponse({ error: `Sheet ${sheetName} not found` }, 404);
  
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return jsonResponse([]); // Only headers or empty
  
  const headers = data[0];
  const rows = data.slice(1);
  
  const result = rows.map(row => {
    let obj = {};
    headers.forEach((header, i) => {
      obj[header] = row[i];
    });
    return obj;
  });
  
  return jsonResponse(result);
}

function addRow(sheetName, dataObj) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(sheetName);
  if (!sheet) return jsonResponse({ error: `Sheet ${sheetName} not found` }, 404);
  
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const newRow = headers.map(header => {
    // Generate ID if it's an ID column and empty
    if (header.toLowerCase().includes('id') && !dataObj[header]) {
      return generateId();
    }
    return dataObj[header] !== undefined ? dataObj[header] : '';
  });
  
  sheet.appendRow(newRow);
  return jsonResponse({ success: true, message: `${sheetName} added successfully`, data: newRow });
}

function editRow(sheetName, dataObj, idColIndex) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(sheetName);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idToFind = dataObj[headers[idColIndex]];
  
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][idColIndex]) === String(idToFind)) {
      const updatedRow = headers.map((header, colIndex) => {
        return dataObj[header] !== undefined ? dataObj[header] : data[i][colIndex];
      });
      sheet.getRange(i + 1, 1, 1, headers.length).setValues([updatedRow]);
      return jsonResponse({ success: true, message: `${sheetName} updated successfully` });
    }
  }
  return jsonResponse({ error: 'Record not found' }, 404);
}

function deleteRow(sheetName, id, idColIndex) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(sheetName);
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][idColIndex]) === String(id)) {
      sheet.deleteRow(i + 1);
      return jsonResponse({ success: true, message: 'Record deleted successfully' });
    }
  }
  return jsonResponse({ error: 'Record not found' }, 404);
}

// --- Specific Functions ---

function issueBook(data) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('IssuedBooks');
  const bookSheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Books');
  
  // Update book status to Issued
  const books = bookSheet.getDataRange().getValues();
  let bookFound = false;
  for (let i = 1; i < books.length; i++) {
    if (String(books[i][0]) === String(data['Book ID'])) { // Assuming Col 0 is Book ID
      bookSheet.getRange(i + 1, 8).setValue('Issued'); // Assuming Col 7 (index 7, column 8) is Status
      bookFound = true;
      break;
    }
  }
  
  if (!bookFound) return jsonResponse({ error: 'Book not found' }, 404);
  
  // Add issue record
  data['Issue ID'] = generateId();
  return addRow('IssuedBooks', data);
}

function returnBook(data) {
  // data needs Issue ID and Book ID
  const issueSheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('IssuedBooks');
  const bookSheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Books');
  
  // Set return date on issue record
  const issues = issueSheet.getDataRange().getValues();
  for (let i = 1; i < issues.length; i++) {
    if (String(issues[i][0]) === String(data['Issue ID'])) {
       issueSheet.getRange(i + 1, 5).setValue(new Date().toISOString().split('T')[0]); // Assuming Col 5 is Return Date
       break;
    }
  }
  
  // Set book status back to Available
  const books = bookSheet.getDataRange().getValues();
  for (let i = 1; i < books.length; i++) {
    if (String(books[i][0]) === String(data['Book ID'])) {
      bookSheet.getRange(i + 1, 8).setValue('Available');
      break;
    }
  }
  
  return jsonResponse({ success: true, message: 'Book returned successfully' });
}

function getDashboardStats() {
  const books = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Books').getLastRow() - 1;
  const members = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('Members').getLastRow() - 1;
  
  const issueData = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('IssuedBooks').getDataRange().getValues();
  let activeIssues = 0;
  let overdueBooks = 0;
  
  const today = new Date();
  
  if (issueData.length > 1) {
    for (let i = 1; i < issueData.length; i++) {
      const returnDate = issueData[i][4]; // Assuming Col 4 is Return Date
      if (!returnDate) {
         activeIssues++;
         // Basic overdue check (assuming 14 day borrow period if not specified, 
         // but for simplicity let's say if no return date and issue date was > 14 days ago)
         const issueDate = new Date(issueData[i][3]);
         const diffTime = Math.abs(today - issueDate);
         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
         if (diffDays > 14) overdueBooks++;
      }
    }
  }
  
  return jsonResponse({
    totalBooks: books > 0 ? books : 0,
    totalMembers: members > 0 ? members : 0,
    totalIssued: activeIssues,
    overdueBooks: overdueBooks
  });
}

// --- Utils ---

function jsonResponse(data, statusCode = 200) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function generateId() {
  return 'ID' + Math.random().toString(36).substr(2, 9).toUpperCase();
}
