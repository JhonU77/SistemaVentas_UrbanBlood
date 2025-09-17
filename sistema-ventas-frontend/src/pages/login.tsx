import React from "react";
import "../styles/login.css";

const Login = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div
        className="card shadow p-4"
        style={{ width: "350px", borderRadius: "15px" }}
      >
        {/* Marca */}
        <h2 className="text-center mb-4 brand-title">Urban Blood</h2>

        {/* Formulario */}
        <form>
          <div className="mb-3">
            <label htmlFor="correo" className="form-label">
              Correo electrónico
            </label>
            <input
              type="email"
              className="form-control"
              id="correo"
              placeholder="Ingresa tu correo"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="contrasena" className="form-label">
              Contraseña
            </label>
            <input
              type="password"
              className="form-control"
              id="contrasena"
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>

          {/* Botón ingresar */}
          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-dark">
              Ingresar
            </button>
          </div>

          {/* Links */}
          <div className="text-center">
            <a href="#" className="d-block mb-2">
              ¿Olvidaste tu contraseña?
            </a>
            <a href="#">Registrarse</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
