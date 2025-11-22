import React from 'react';

function LinkTable({ links, deleteLink }) {
  if (links.length === 0) {
    return <p style={{ textAlign: 'center', color: '#555' }}>No links added yet.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Code</th>
          <th>URL</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {links.map((link) => (
          <tr key={link.id}>
            <td data-label="Code">{link.code}</td>
            <td data-label="URL">{link.url}</td>
            <td className="actions" data-label="Actions">
              <button onClick={() => deleteLink(link.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LinkTable;
