function RegisterPage() {
  return (
    <div className="center-page">
      <section className="card form-card">
        <h2>Register</h2>

        <label className="form-field">
          <span>Username</span>
          <input type="text" />
        </label>

        <label className="form-field">
          <span>Password</span>
          <input type="password" />
        </label>

        <label className="form-field">
          <span>Verify Password</span>
          <input type="password" />
        </label>

        <button>Submit</button>
      </section>
    </div>
  );
}

export default RegisterPage;