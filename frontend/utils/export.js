/**
 * Formats data objects for consistent export.
 * Flattens nested objects if necessary.
 */
export const formatDataForExport = (data) => {
    if (!data || !data.length) return [];

    return data.map(row => {
        const flattened = {};
        Object.keys(row).forEach(key => {
            // Logic to handle nested objects or removing unwanted keys like 'id' or 'logo'
            if (key !== 'id' && key !== 'sponsor_logo' && key !== 'image') {
                const val = row[key];
                flattened[key] = typeof val === 'object' && val !== null ? JSON.stringify(val) : val;
            }
        });
        return flattened;
    });
};

/**
 * Exports data to a CSV file.
 * @param {Array} data - Array of objects
 * @param {string} filename - Desired filename without extension
 */
export const exportToCSV = (data, filename = 'export') => {
    if (!data || !data.length) {
        console.warn('No data to export');
        return;
    }

    const formattedData = formatDataForExport(data);
    const headers = Object.keys(formattedData[0]);

    const csvContent = [
        headers.join(','), // Header row
        ...formattedData.map(row => headers.map(fieldName => {
            let val = row[fieldName] || '';
            // Escape quotes and wrap in quotes if contains comma
            val = String(val).replace(/"/g, '""');
            if (val.search(/("|,|\n)/g) >= 0) {
                val = `"${val}"`;
            }
            return val;
        }).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

/**
 * Triggers a browser print window for a "PDF-like" export.
 * This is a lightweight solution without external libraries like jsPDF.
 * @param {Array} data 
 * @param {string} title 
 */
export const exportToPDF = (data, title = 'Report') => {
    if (!data || !data.length) return;

    const formattedData = formatDataForExport(data);
    const headers = Object.keys(formattedData[0]);

    // Create a minimal HTML structure for the print window
    const printWindow = window.open('', '', 'height=600,width=800');

    const html = `
    <html>
      <head>
        <title>${title}</title>
        <style>
          body { font-family: sans-serif; padding: 20px; }
          h1 { color: #333; text-align: center; margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; font-size: 12px; }
          th { background-color: #f2f2f2; font-weight: bold; }
          tr:nth-child(even) { background-color: #f9f9f9; }
          .footer { margin-top: 20px; text-align: right; font-size: 10px; color: #666; }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <table>
          <thead>
            <tr>
              ${headers.map(h => `<th>${h.toUpperCase().replace(/_/g, ' ')}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${formattedData.map(row => `
              <tr>
                ${headers.map(h => `<td>${row[h]}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="footer">Generated on ${new Date().toLocaleString()} by SponsorSync</div>
      </body>
    </html>
  `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    // Allow time for styles to load (though they are inline)
    setTimeout(() => {
        printWindow.print();
        // printWindow.close(); // Optional: close after print
    }, 500);
};
