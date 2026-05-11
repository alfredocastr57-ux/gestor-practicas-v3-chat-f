import { useState, useEffect } from 'react';

function PracticeForm({ onAdd, onValidationError, practicaEditar }) {
  const [form, setForm] = useState({
    nombre: '',
    tema: '',
    objetivo: '',
    herramientas: '',
    evidencia: '',
    fecha: '',
    dificultad: 'Básico'
  });

  // Cargar datos al editar
  useEffect(() => {
    if (practicaEditar) {
      setForm({
        ...practicaEditar,
        herramientas: practicaEditar.herramientas.join(', ')
      });
    }
  }, [practicaEditar]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación
    if (!form.nombre || !form.tema || !form.objetivo || !form.fecha) {
      onValidationError(
        'Completa los campos obligatorios: nombre, tema, objetivo y fecha.'
      );
      return;
    }

    // Validar fecha desde hoy en adelante
    const hoy = new Date().toISOString().split('T')[0];

    if (form.fecha < hoy) {
      onValidationError(
        'No puedes registrar prácticas con fechas anteriores a hoy.'
      );
      return;
    }

    const nuevaPractica = {
      ...form,
      id: practicaEditar ? practicaEditar.id : Date.now(),
      herramientas: form.herramientas
        .split(',')
        .map((h) => h.trim())
        .filter(Boolean)
    };

    onAdd(nuevaPractica);

    // Reset
    setForm({
      nombre: '',
      tema: '',
      objetivo: '',
      herramientas: '',
      evidencia: '',
      fecha: '',
      dificultad: 'Básico'
    });
  };

  return (
    <form className="practice-form" onSubmit={handleSubmit}>
      <h2>
        {practicaEditar ? 'Editar práctica' : 'Registrar nueva práctica'}
      </h2>

      <div className="form-group">
        <label>Nombre de la práctica *</label>
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej. Práctica de APIs REST"
        />
      </div>

      <div className="form-group">
        <label>Tema *</label>
        <input
          type="text"
          name="tema"
          value={form.tema}
          onChange={handleChange}
          placeholder="Ej. Desarrollo Web"
        />
      </div>

      <div className="form-group">
        <label>Objetivo *</label>
        <textarea
          name="objetivo"
          value={form.objetivo}
          onChange={handleChange}
          placeholder="Lo que se espera lograr..."
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Herramientas requeridas</label>
        <input
          type="text"
          name="herramientas"
          value={form.herramientas}
          onChange={handleChange}
          placeholder="VS Code, Postman, GitHub"
        />
      </div>

      <div className="form-group">
        <label>Evidencia esperada</label>
        <input
          type="text"
          name="evidencia"
          value={form.evidencia}
          onChange={handleChange}
          placeholder="Ej. Reporte PDF + capturas"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Fecha de realización *</label>
          <input
            type="date"
            name="fecha"
            value={form.fecha}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div className="form-group">
          <label>Nivel de dificultad</label>
          <select
            name="dificultad"
            value={form.dificultad}
            onChange={handleChange}
          >
            <option value="Básico">Básico</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn-primary">
        {practicaEditar ? 'Actualizar práctica' : 'Guardar práctica'}
      </button>
    </form>
  );
}

export default PracticeForm;