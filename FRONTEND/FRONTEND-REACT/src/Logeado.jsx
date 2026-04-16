/*logeado-token-usuario-admin*/
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function Logeado() {
  const navigate = useNavigate();
  const [modal, setModal] = useState(null); // "success" | "error" | null
  const [mensaje, setMensaje] = useState("");

  const cerrarSesion = async () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("rol");
      localStorage.removeItem("userEmail");

      setMensaje("Sesión cerrada correctamente");
      setModal("success");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (e) {
      setMensaje("Error al cerrar sesión");
      setModal("error");
    }
  };

  const cerrarModal = () => setModal(null);

  return (
    <div className="page-bg">
      <div className="topbar">
        <div className="brand"></div>
        <button className="btn-logout" onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </div>

      <div className="center-box">
        <div>
          <h1>YA ESTÁS LOGEADO</h1>
          <p className="small">
            Usuario: <b>{localStorage.getItem("userEmail")}</b>
          </p>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={cerrarModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            {modal === "success" ? (
              <>
                <h3>✅ Sesión cerrada</h3>
                <p>{mensaje}</p>
                <p className="small">Volviendo al login...</p>
              </>
            ) : (
              <>
                <h3>❌ Error</h3>
                <p>{mensaje}</p>
                <button onClick={cerrarModal}>Cerrar</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}