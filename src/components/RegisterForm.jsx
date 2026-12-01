const RegisterForm = () => (
  <form className="form">
    <div className="field">
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" autoComplete="name" required />
    </div>

    <div className="field">
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        name="email"
        type="email"
        autoComplete="email"
        aria-describedby="register-email-help"
        required
      />
      <p id="register-email-help" className="help">
        Usa tu correo institucional, por ejemplo nombre@espe.edu.ec.
      </p>
    </div>

    <div className="field">
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" name="career" type="text" required />
    </div>

    <button type="submit">Registrarme</button>
  </form>
);

export default RegisterForm;
