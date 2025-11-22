import React, { useState } from 'react';
import LinkForm from './LinkForm';
import LinkTable from './LinkTable';

function Dashboard() {
  const [links, setLinks] = useState([]);

  const addLink = (link) => {
    setLinks([...links, link]);
  };

  const deleteLink = (id) => {
    setLinks(links.filter(link => link.id !== id));
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <LinkForm addLink={addLink} />
      <LinkTable links={links} deleteLink={deleteLink} />
    </div>
  );
}

export default Dashboard;
