"use client";

import { useForm, ValidationError } from "@formspree/react";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import styles from "./ContactForm.module.css";

type FieldName = "name" | "email" | "message";

const fields: { name: FieldName; label: string }[] = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email" },
  { name: "message", label: "Message" },
];

export function ContactForm({ formId }: { formId: string }) {
  const [state, handleSubmit] = useForm(formId);
  const successRef = useRef<HTMLParagraphElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.succeeded) successRef.current?.focus();
  }, [state.succeeded]);

  useEffect(() => {
    if (state.errors) errorRef.current?.focus();
  }, [state.errors]);

  if (state.succeeded) {
    return (
      <p
        className={styles.success}
        ref={successRef}
        role="status"
        tabIndex={-1}
      >
        Thanks — your message was sent. I’ll reply by email.
      </p>
    );
  }

  const { errors } = state;
  const hasFieldErrors = fields.some(
    ({ name }) => (errors?.getFieldErrors(name).length ?? 0) > 0,
  );

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      aria-busy={state.submitting}
    >
      {errors && (
        <div
          className={styles.error}
          ref={errorRef}
          role="alert"
          tabIndex={-1}
        >
          <p>
            Your message wasn’t sent.{" "}
            {errors.getFormErrors()[0]?.message ??
              (hasFieldErrors
                ? "Please check the highlighted fields."
                : "Something went wrong.")}
          </p>
          <p>
            Your text is still here. Try again, or email{" "}
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </div>
      )}
      {fields.map(({ name, label }) => {
        const invalid = (errors?.getFieldErrors(name).length ?? 0) > 0;
        const errorId = `contact-${name}-error`;
        const common = {
          id: `contact-${name}`,
          name,
          required: true,
          "aria-invalid": invalid || undefined,
          "aria-describedby": invalid ? errorId : undefined,
        };

        return (
          <div className={styles.field} key={name}>
            <label htmlFor={common.id}>{label}</label>
            {name === "message" ? (
              <textarea {...common} rows={6} />
            ) : (
              <input
                {...common}
                type={name === "email" ? "email" : "text"}
                autoComplete={name === "email" ? "email" : "name"}
              />
            )}
            <ValidationError
              className={styles.fieldError}
              id={errorId}
              prefix={label}
              field={name}
              errors={errors}
            />
          </div>
        );
      })}
      <button
        className="button button-primary"
        disabled={state.submitting}
        type="submit"
      >
        {state.submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
