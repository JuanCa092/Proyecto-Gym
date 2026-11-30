import { useState } from "react";
import { Moon, Sun } from "lucide-react";

const initialForm = {
  email: "",
  password: "",
  confirmPassword: "",
  firstName: "",
  lastName: "",
  phone: "",
  idType: "CC",
  idNumber: "",
};

const steps = ["Credenciales", "Datos personales"];

export function RegistrarUsuarioView({ onCreateAccount = () => {} }) {
  const [form, setForm] = useState(initialForm);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [isDark, setIsDark] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validateStep = () => {
    const nextErrors = {};

    if (step === 1) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = "Ingresa un correo electrónico válido";
      }
      if (form.password.length < 8) {
        nextErrors.password = "La contraseña debe tener mínimo 8 caracteres";
      }
      if (form.confirmPassword !== form.password) {
        nextErrors.confirmPassword = "Las contraseñas no coinciden";
      }
    } else {
      if (!form.firstName.trim()) nextErrors.firstName = "Ingresa tu nombre";
      if (!form.lastName.trim()) nextErrors.lastName = "Ingresa tu apellido";
      if (!form.phone.trim()) nextErrors.phone = "Ingresa tu teléfono";
      if (!form.idNumber.trim()) {
        nextErrors.idNumber = "Ingresa tu número de identificación";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContinue = (event) => {
    event.preventDefault();
    if (validateStep()) setStep(2);
  };

  const handleCreateAccount = (event) => {
    event.preventDefault();
    if (!validateStep()) return;

    onCreateAccount({
      id: `acc-${Date.now()}`,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      idType: form.idType,
      idNumber: form.idNumber.trim(),
      accountType: "cliente",
      specialties: [],
      createdBy: "Registro público",
      createdAt: new Date().toLocaleDateString("es-CO", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    });
    setSubmitted(true);
  };

  const panelClass = isDark
    ? "bg-slate-950 text-white"
    : "bg-white text-slate-950";
  const mutedTextClass = isDark ? "text-slate-400" : "text-slate-500";
  const inputClass = `h-[32px] w-full rounded-[7px] border border-amber-300 bg-transparent px-3 text-[13px] outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/15 ${
    isDark ? "text-white" : "text-slate-900"
  }`;

  const renderField = (name, label, props = {}) => (
    <div>
      <label
        htmlFor={name}
        className={`mb-1 block text-[12px] font-medium ${
          isDark ? "text-slate-200" : "text-slate-900"
        }`}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        value={form[name]}
        onChange={updateField(name)}
        className={inputClass}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        {...props}
      />
      {errors[name] && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-500">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <main
      id="inicio"
      className={`relative grid min-h-screen grid-cols-1 lg:grid-cols-2 ${panelClass}`}
    >
      <nav
        aria-label="Navegación principal"
        className="absolute inset-x-0 top-0 z-20 grid h-[68px] grid-cols-2 items-center px-4 sm:px-7"
      >
        <a
          href="/"
          className="w-fit text-[20px] font-bold tracking-tight text-amber-400"
        >
          GymLocator
        </a>
        <div className="flex items-center justify-end gap-3 sm:gap-6">
          <a
            href="/"
            className={`text-xs transition hover:text-amber-500 sm:text-sm ${
              isDark ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Inicio
          </a>
          <a
            href="/login"
            className="whitespace-nowrap text-xs font-medium text-amber-500 transition hover:text-amber-600 sm:text-sm"
          >
            Iniciar sesión
          </a>
          <button
            type="button"
            onClick={() => setIsDark((current) => !current)}
            aria-label={isDark ? "Activar tema claro" : "Activar tema oscuro"}
            className="rounded-full p-1 text-amber-400 transition hover:bg-amber-400/10"
          >
            {isDark ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </nav>

      <section className="relative hidden min-h-screen overflow-hidden bg-slate-900 lg:block">
        <img
          src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1400&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute inset-x-0 top-[45%] z-10 mx-auto w-[min(380px,72%)] -translate-y-1/2 text-white">
          <h1 className="max-w-[360px] text-[30px] font-bold leading-[1.12] tracking-tight">
            Comienza tu
            <br />
            transformación
          </h1>
          <p className="mt-3 max-w-[360px] text-[16px] leading-6 text-white/95">
            Únete a nuestra comunidad y alcanza tus metas fitness
          </p>
        </div>
      </section>

      <section
        className={`relative flex min-h-screen items-center justify-center px-6 py-20 sm:px-10 ${panelClass}`}
      >
        <div className="w-full max-w-[380px]">
          {submitted ? (
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/15 text-amber-500">
                ✓
              </div>
              <h2 className="text-[25px] font-semibold">¡Cuenta creada!</h2>
              <p className={`mt-2 text-sm ${mutedTextClass}`}>
                Tu registro se completó correctamente.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(initialForm);
                  setStep(1);
                  setSubmitted(false);
                }}
                className="mt-6 text-sm font-medium text-amber-500 hover:text-amber-600"
              >
                Volver al registro
              </button>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <div className="mb-2 flex items-center justify-between text-[12px]">
                  <span className={mutedTextClass}>Paso {step} de 2</span>
                  <span className="font-semibold text-amber-500">
                    {steps[step - 1]}
                  </span>
                </div>
                <div
                  className={`h-[5px] overflow-hidden rounded-full ${
                    isDark ? "bg-slate-800" : "bg-slate-100"
                  }`}
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={2}
                  aria-valuenow={step}
                  aria-label={`Paso ${step} de 2`}
                >
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all duration-300"
                    style={{ width: `${step * 50}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center">
                  {[1, 2].map((stepNumber) => (
                    <div className="flex items-center" key={stepNumber}>
                      {stepNumber > 1 && (
                        <span
                          className={`mr-2 h-px w-7 ${
                            isDark ? "bg-slate-700" : "bg-slate-200"
                          }`}
                        />
                      )}
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-medium ${
                          stepNumber === step
                            ? "border-amber-400 text-amber-500"
                            : isDark
                              ? "border-slate-700 text-slate-400"
                              : "border-slate-200 text-slate-500"
                        }`}
                      >
                        {stepNumber}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <h2 className="text-[25px] font-semibold leading-tight">
                {step === 1 ? "Crear Cuenta" : "Datos personales"}
              </h2>
              <p className={`mt-2 text-[13px] ${mutedTextClass}`}>
                {step === 1
                  ? "Ingresa tu correo y una contraseña segura"
                  : "Cuéntanos un poco más sobre ti"}
              </p>

              {step === 1 ? (
                <form onSubmit={handleContinue} className="mt-6 space-y-3.5">
                  {renderField("email", "Correo electrónico", {
                    type: "email",
                    placeholder: "tu@email.com",
                    autoComplete: "email",
                  })}
                  {renderField("password", "Contraseña", {
                    type: "password",
                    placeholder: "Mínimo 8 caracteres",
                    autoComplete: "new-password",
                  })}
                  {renderField("confirmPassword", "Confirmar contraseña", {
                    type: "password",
                    placeholder: "Repite tu contraseña",
                    autoComplete: "new-password",
                  })}
                  <button
                    type="submit"
                    className="h-8 w-full rounded-[7px] bg-amber-400 text-[12px] font-semibold text-slate-950 transition hover:bg-amber-500"
                  >
                    Continuar
                  </button>
                </form>
              ) : (
                <form onSubmit={handleCreateAccount} className="mt-6 space-y-3.5">
                  <div className="grid grid-cols-2 gap-3">
                    {renderField("firstName", "Nombre", {
                      placeholder: "Tu nombre",
                      autoComplete: "given-name",
                    })}
                    {renderField("lastName", "Apellido", {
                      placeholder: "Tu apellido",
                      autoComplete: "family-name",
                    })}
                  </div>
                  {renderField("phone", "Teléfono", {
                    type: "tel",
                    placeholder: "+57 300 000 0000",
                    autoComplete: "tel",
                  })}
                  <div className="grid grid-cols-[120px_1fr] gap-3">
                    <div>
                      <label
                        htmlFor="idType"
                        className={`mb-1 block text-[12px] font-medium ${
                          isDark ? "text-slate-200" : "text-slate-900"
                        }`}
                      >
                        Tipo de documento
                      </label>
                      <select
                        id="idType"
                        value={form.idType}
                        onChange={updateField("idType")}
                        className={inputClass}
                      >
                        <option value="CC">CC</option>
                        <option value="CE">CE</option>
                        <option value="TI">TI</option>
                        <option value="PAS">Pasaporte</option>
                      </select>
                    </div>
                    {renderField("idNumber", "Número de documento", {
                      placeholder: "1234567890",
                      autoComplete: "off",
                    })}
                  </div>
                  <div className="flex gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className={`h-9 flex-1 rounded-[7px] border text-[12px] font-medium transition ${
                        isDark
                          ? "border-slate-700 text-slate-200 hover:bg-slate-900"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Volver
                    </button>
                    <button
                      type="submit"
                      className="h-9 flex-1 rounded-[7px] bg-amber-400 text-[12px] font-semibold text-slate-950 transition hover:bg-amber-500"
                    >
                      Crear cuenta
                    </button>
                  </div>
                </form>
              )}

              <p className={`mt-7 text-center text-[12px] ${mutedTextClass}`}>
                ¿Ya tienes una cuenta?{" "}
                <a
                  href="/login"
                  className="font-medium text-amber-500 hover:text-amber-600"
                >
                  Inicia sesión aquí
                </a>
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
