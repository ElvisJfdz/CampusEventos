import { fireEvent, render, screen } from "@testing-library/react";
import EventCard from "../components/EventCard.jsx";

const event = {
  id: "evt-test",
  titulo: "Congreso de prueba",
  descripcion: "Descripción del evento",
  tipo: "Conferencia",
  fecha: "2027-01-15",
  hora: "09:00",
  modalidad: "Presencial",
  lugar: "Auditorio",
  cupos: 40,
  inscritos: 12
};

test("muestra el título, tipo, fecha y capacidad del evento", () => {
  render(<EventCard event={event} />);
  expect(screen.getByText("Congreso de prueba")).toBeInTheDocument();
  expect(screen.getByText("Conferencia")).toBeInTheDocument();
  expect(screen.getByText("12")).toBeInTheDocument();
  expect(screen.getByText(/40 inscritos/)).toBeInTheDocument();
});

test("ejecuta las acciones de editar y eliminar para el evento seleccionado", () => {
  const onEdit = jest.fn();
  const onDelete = jest.fn();
  render(<EventCard event={event} onEdit={onEdit} onDelete={onDelete} />);
  fireEvent.click(screen.getByRole("button", { name: "Editar evento" }));
  fireEvent.click(screen.getByRole("button", { name: "Eliminar evento" }));
  expect(onEdit).toHaveBeenCalledWith(event);
  expect(onDelete).toHaveBeenCalledWith(event);
});
