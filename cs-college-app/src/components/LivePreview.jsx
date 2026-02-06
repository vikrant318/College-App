import React, { useEffect, useRef } from 'react';

export default function LivePreview({ html, css }) {
  const iframeRef = useRef(null);

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      const combinedContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              ${css || ''}
            </style>
          </head>
          <body>
            ${html || ''}
          </body>
        </html>
      `;
      
      doc.open();
      doc.write(combinedContent);
      doc.close();
    }
  }, [html, css]);

  return (
    <div className="live-preview">
      <div className="preview-header">
        <span>Live Preview</span>
        <button onClick={() => {
          if (iframeRef.current) {
            iframeRef.current.contentWindow.location.reload();
          }
        }}>
          Refresh
        </button>
      </div>
      <iframe
        ref={iframeRef}
        title="preview"
        className="preview-frame"
        sandbox="allow-same-origin allow-scripts"
      />
    </div>
  );
}