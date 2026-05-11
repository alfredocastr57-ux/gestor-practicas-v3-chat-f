function ResourceTag({ resource }) {
  const colores = {
    'VS Code': '#007ACC',
    'Postman': '#FF6C37',
    'GitHub': '#24292e',
    'Node.js': '#68A063',
    'React': '#61DAFB',
    'MongoDB': '#47A248'
  };

  const color = colores[resource] || '#6c757d';

  return (
    <span className="resource-tag" style={{ backgroundColor: color }}>
      {resource}
    </span>
  );
}

export default ResourceTag;
