import { createApp } from "./app.js";

const port = process.env.PORT || 4000;
createApp().listen(port, () => {
  console.log(`CampusEventos API disponible en http://localhost:${port}`);
});
