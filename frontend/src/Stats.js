import React from 'react';
import { useParams } from 'react-router-dom';

function Stats() {
  const { code } = useParams();

  return (
    <div>
      <h1>Stats Page</h1>
      <p>Code: {code}</p>
    </div>
  );
}

export default Stats;
