import { useId } from "react";

function FormInput({ as = "input", id, label, hint, error, className = "", wrapperClassName = "", children, ...props }) {
  const generatedId = useId();
  const fieldId = id ?? props.name ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [props["aria-describedby"], hintId, errorId].filter(Boolean).join(" ") || undefined;
  const Element = as;

  return (
    <div className={`grid gap-2 ${wrapperClassName}`.trim()}>
      {label && <label htmlFor={fieldId} className="text-base font-semibold text-graphite">{label}{props.required && <span aria-hidden="true"> *</span>}</label>}
      <Element
        {...props}
        id={fieldId}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={describedBy}
        className={`min-h-11 w-full rounded-control border border-[#c9c7c2] bg-white px-3 py-2 text-base font-normal text-graphite outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-graphite/50 focus:border-gold-dark focus:ring-2 focus:ring-gold/20 disabled:cursor-not-allowed disabled:opacity-60 ${error ? "border-red-700 focus:border-red-700 focus:ring-red-700/15" : ""} ${className}`.trim()}
      >
        {children}
      </Element>
      {hint && <p id={hintId} className="text-sm leading-relaxed text-graphite/70">{hint}</p>}
      {error && <p id={errorId} role="alert" className="text-sm leading-relaxed text-red-800">{error}</p>}
    </div>
  );
}

export default FormInput;
