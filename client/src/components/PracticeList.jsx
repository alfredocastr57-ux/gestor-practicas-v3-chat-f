import PracticeCard from './PracticeCard.jsx';

function PracticeList({ practicas, onDelete, onEdit }) {

  if (practicas.length === 0) {
    return (
      <div className="empty-state">
        <h3>No hay prácticas registradas</h3>
        <p>Agrega una nueva práctica para comenzar.</p>
      </div>
    );
  }

  return (
    <section className="practice-list">

      {practicas.map((practica) => (
        <PracticeCard
          key={practica.id}
          practica={practica}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}

    </section>
  );
}

export default PracticeList;