import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import EventForm from "../components/EventForm.jsx";

function completeForm() {
  fireEvent.change(screen.getByLabelText(/Nombre del evento/), { target: { value: "Seminario de prueba" } });
  fireEvent.change(screen.getByLabelText(/Descripción/), { target: { value: "Descripción de la actividad." } });
  fireEvent.change(screen.getByLabelText(/Tipo/), { target: { value: "Seminario" } });
  fireEvent.change(screen.getByLabelText(/Modalidad/), { target: { value: "Virtual" } });
  fireEvent.change(screen.getByLabelText(/Fecha/), { target: { value: "2027-05-12" } });
  fireEvent.change(screen.getByLabelText(/Hora/), { target: { value: "10:30" } });
  fireEvent.change(screen.getByLabelText(/Lugar/), { target: { value: "Aula virtual" } });
  fireEvent.change(screen.getByLabelText(/Cupos/), { target: { value: "35" } });
  fireEvent.change(screen.getByLabelText(/Ponente/), { target: { value: "Docente de prueba" } });
}

test("envía los datos completos y convierte los cupos a número", async () => {
  const onSave = jest.fn().mockResolvedValue(undefined);
  render(<EventForm onSave={onSave} onCancel={jest.fn()} saving={false} />);
  completeForm();
  fireEvent.submit(screen.getByTestId("event-form"));
  await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
  expect(onSave).toHaveBeenCalledWith(expect.objectContaining({
    titulo: "Seminario de prueba",
    tipo: "Seminario",
    modalidad: "Virtual",
    cupos: 35
  }));
});

test("muestra un mensaje cuando faltan datos obligatorios", async () => {
  const onSave = jest.fn();
  render(<EventForm onSave={onSave} onCancel={jest.fn()} saving={false} />);
  fireEvent.submit(screen.getByTestId("event-form"));
  expect(await screen.findByText("Completa todos los campos obligatorios.")).toBeInTheDocument();
  expect(onSave).not.toHaveBeenCalled();
});

test("carga los datos de un evento cuando se abre en modo edición", () => {
  const existing = {
    titulo: "Evento existente", descripcion: "Descripción", tipo: "Taller", fecha: "2027-06-10",
    hora: "11:00", modalidad: "Presencial", lugar: "Laboratorio", cupos: 25, ponente: "Responsable"
  };
  render(<EventForm initialEvent={existing} onSave={jest.fn()} onCancel={jest.fn()} saving={false} />);
  expect(screen.getByLabelText(/Nombre del evento/)).toHaveValue("Evento existente");
  expect(screen.getByLabelText(/Cupos/)).toHaveValue(25);
});
