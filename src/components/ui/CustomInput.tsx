import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface CustomInputProps {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  type?: "text" | "number" | "textarea";
  step?: string;
  rows?: number;
  required?: boolean;
}

export function CustomInput({
  id,
  label,
  registration,
  error,
  type = "text",
  step,
  rows = 3,
  required = false,
}: CustomInputProps) {
  const inputClass = `w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
    error ? "border-red-400 bg-red-50" : "border-gray-300"
  }`;
  const errorId = `err-${id}`;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
        {required && " *"}
      </label>
      {type === "textarea" ? (
        <textarea
          id={id}
          rows={rows}
          {...registration}
          className={inputClass}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        />
      ) : (
        <input
          id={id}
          type={type}
          step={step}
          {...registration}
          className={inputClass}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        />
      )}
      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
}
