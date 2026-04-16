const API_URL = "http://localhost:8091";

// Registrar usuario o administrador
export async function registrarUsuario(email, password, rol) {
  const response = await fetch(`${API_URL}/api/administrador/registrar`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      "Authorization": `Bearer ${localStorage.getItem("token")}` // Necesitas el token aquí
    },
    body: JSON.stringify({ email, password, rol }),
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(text);
  }

  return text;
}

// Listar todos los usuarios
export async function listarUsuarios() {
  // Corregido: Agregado /api/administrador/
  const response = await fetch(`${API_URL}/api/administrador/listarUsuarios`, {
    headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
  });
  if (!response.ok) throw new Error("Error al obtener la lista de usuarios");
  return response.json();
}

// Desbloquear usuario por ID
export async function desbloquearUsuario(id) {
  // Corregido: Agregado /api/administrador/
  const response = await fetch(`${API_URL}/api/administrador/desbloquear/${id}`, {
    method: "PUT",
    headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
  });
  const text = await response.text();
  if (!response.ok) throw new Error(text);
  return text;
}