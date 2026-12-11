"use client";

import { useState } from "react";
import Link from "next/link";
import { APPLICATION_CONSENT } from "../lib/application-consent";

const checkboxClass =
  "mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 text-[#04737d] focus:ring-[#04737d]";

function ConsentCheckbox({
  id,
  name,
  text,
  required = false,
  error,
  register,
  values,
  onChange,
  children,
  textClass = "text-[13px] leading-5 text-gray-600",
}) {
  const field = register
    ? register(name)
    : {
        name,
        checked: Boolean(values?.[name]),
        onChange: (event) => onChange?.(name, event.target.checked),
      };

  return (
    <div>
      <div className="flex items-start gap-3">
        <input id={id} type="checkbox" className={checkboxClass} {...field} />
        <label
          htmlFor={id}
          className={`cursor-pointer ${textClass}`}
        >
          {children || text}
          {required ? <span className="text-red-500"> *</span> : null}
        </label>
      </div>
      {error ? (
        <p className="mt-1 pl-7 text-xs leading-4 text-red-600">{error}</p>
      ) : null}
    </div>
  );
}

export default function ApplicationConsentFields({
  idPrefix = "consent",
  register,
  values,
  onChange,
  errors = {},
}) {
  const [expanded, setExpanded] = useState(false);
  const fieldError = (name) => errors[name]?.message || errors[name] || "";
  const longTextClass = expanded
    ? "text-[13px] leading-5 text-gray-600"
    : "line-clamp-2 text-[13px] leading-5 text-gray-600";

  return (
    <div className="space-y-3 rounded-lg bg-[#f4f8f8] px-3 py-3 sm:px-4">
      <p className={longTextClass}>
        {APPLICATION_CONSENT.notice}{" "}
        <Link
          href="/privacy-policy"
          target="_blank"
          className="font-semibold text-[#04737d] underline underline-offset-2 hover:text-[#035057]"
        >
          Политика за поверителност
        </Link>
      </p>

      <ConsentCheckbox
        id={`${idPrefix}-age`}
        name="age_confirmation"
        text={APPLICATION_CONSENT.age}
        required
        error={fieldError("age_confirmation")}
        register={register}
        values={values}
        onChange={onChange}
      />
      <div>
        <div className="flex items-start gap-3">
          <input
            id={`${idPrefix}-terms`}
            type="checkbox"
            className={checkboxClass}
            {...(register
              ? register("terms_accepted")
              : {
                  name: "terms_accepted",
                  checked: Boolean(values?.terms_accepted),
                  onChange: (event) =>
                    onChange?.("terms_accepted", event.target.checked),
                })}
          />
          <p className="text-[13px] leading-5 text-gray-600">
            <label htmlFor={`${idPrefix}-terms`} className="cursor-pointer">
              Запознах се и приемам
            </label>{" "}
            <Link
              href="/usloviya-za-polzvane"
              target="_blank"
              className="font-semibold text-[#04737d] underline underline-offset-2 hover:text-[#035057]"
            >
              Условията за ползване
            </Link>
            <label htmlFor={`${idPrefix}-terms`} className="cursor-pointer">
              .<span className="text-red-500"> *</span>
            </label>
          </p>
        </div>
        {fieldError("terms_accepted") ? (
          <p className="mt-1 pl-7 text-xs leading-4 text-red-600">
            {fieldError("terms_accepted")}
          </p>
        ) : null}
      </div>
      <ConsentCheckbox
        id={`${idPrefix}-health`}
        name="health_data_consent"
        text={APPLICATION_CONSENT.health}
        required
        error={fieldError("health_data_consent")}
        register={register}
        values={values}
        onChange={onChange}
        textClass={longTextClass}
      />
      <ConsentCheckbox
        id={`${idPrefix}-future`}
        name="future_trials_consent"
        text={APPLICATION_CONSENT.future}
        error={fieldError("future_trials_consent")}
        textClass={longTextClass}
        register={register}
        values={values}
        onChange={onChange}
      />
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        className="text-[13px] font-semibold text-[#04737d] underline underline-offset-2 hover:text-[#035057]"
      >
        {expanded ? "Вижте по-малко" : "Вижте повече"}
      </button>
    </div>
  );
}
