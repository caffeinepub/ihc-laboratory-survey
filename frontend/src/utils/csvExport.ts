import type { SurveyResponse } from '../backend';

export async function generateCSV(responses: SurveyResponse[]): Promise<void> {
  // Define CSV headers
  const headers = [
    'Response ID',
    'Submission Date',
    'Name',
    'Designation',
    'Contact Number',
    'Q1: Manually',
    'Q1: Spreadsheet',
    'Q1: Data Entry Service',
  ];

  // Convert responses to CSV rows
  const rows = responses.map((response) => {
    const timestamp = new Date(Number(response.timestamp) / 1000000);
    const formattedDate = timestamp.toLocaleString();

    return [
      Number(response.id).toString(),
      formattedDate,
      escapeCSVField(response.userInfo.name),
      escapeCSVField(response.userInfo.designation),
      escapeCSVField(response.userInfo.contactNumber),
      response.q1.manually ? 'Yes' : 'No',
      response.q1.spreadsheet ? 'Yes' : 'No',
      response.q1.dataEntryService ? 'Yes' : 'No',
    ];
  });

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  // Create blob and trigger download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const timestamp = new Date().toISOString().split('T')[0];
  const filename = `survey-responses-${timestamp}.csv`;
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
}

function escapeCSVField(field: string): string {
  // Escape fields containing commas, quotes, or newlines
  if (field.includes(',') || field.includes('"') || field.includes('\n')) {
    return `"${field.replace(/"/g, '""')}"`;
  }
  return field;
}
