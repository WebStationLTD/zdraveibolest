"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { useAuth } from "../contexts/AuthContext";
import Link from "next/link";
import ApplicationConsentFields from "./ApplicationConsentFields";
import { consentSubmission } from "../lib/application-consent";

// Diseases grouped by therapeutic area slug (identical to RegisterForm)
const DISEASES_BY_AREA = {
  "akusher-ginekologia": [
    "Лейомиома на матката (маточни миоми)",
    "Ендометриоза – тазова",
    "Аденомиоза",
    "Синдром на поликистозните яйчници (PCOS)",
    "Хиперменорея",
    "Дисменорея",
    "Аменорея",
    "Бактериална вагиноза",
    "Вулвовагинална кандидоза",
    "HPV инфекция",
    "Цервикална дисплазия (CIN I–III)",
    "Инфертилитет – женски фактор",
    "Прееклампсия",
    "Гестационен диабет",
    "Преждевременно раждане",
  ],
  alergologia: [
    "Сезонен алергичен ринит",
    "Целогодишен алергичен ринит",
    "Алергична бронхиална астма",
    "Атопичен дерматит",
    "Ангиоедем (оток на Квинке)",
    "Хронична спонтанна уртикария",
    "Физикална уртикария",
    "Анафилактична реакция",
    "Хранителна алергия – IgE-медиирана",
    "Лекарствена алергия",
    "Алергия към ужилвания от насекоми",
    "Алергичен конюнктивит",
    "Контактен алергичен дерматит",
  ],
  pulmologia: [
    "Бронхиална астма",
    "ХОББ – GOLD I–IV",
    "Хроничен бронхит",
    "Емфизем",
    "Пневмония – бактериална",
    "Пневмония – вирусна",
    "Интерстициална белодробна фиброза",
    "Идиопатична белодробна фиброза",
    "Обструктивна сънна апнея",
    "Белодробна хипертония",
    "Бронхоекстазии",
    "Туберкулоза – белодробна",
  ],
  kardiologia: [
    "Артериална хипертония",
    "Исхемична болест на сърцето",
    "Стабилна стенокардия",
    "Нестабилна стенокардия",
    "Остър миокарден инфаркт",
    "Хронична сърдечна недостатъчност",
    "Предсърдно мъждене",
    "Суправентрикуларни тахикардии",
    "Камерни аритмии",
    "Дилатативна кардиомиопатия",
    "Хипертрофична кардиомиопатия",
    "Аортна стеноза",
    "Митрална регургитация",
  ],
  gastroenterologia: [
    "Остър гастрит",
    "Хроничен гастрит",
    "Helicobacter pylori инфекция",
    "ГЕРБ",
    "Язва на стомаха",
    "Язва на дванадесетопръстника",
    "Синдром на раздразненото черво",
    "Болест на Крон",
    "Улцерозен колит",
    "Чернодробна стеатоза (NAFLD)",
    "Неалкохолен стеатохепатит (NASH)",
    "Хроничен хепатит B",
    "Хроничен хепатит C",
    "Жлъчнокаменна болест",
    "Хроничен панкреатит",
  ],
  nefrologia: [
    "Хронично бъбречно заболяване",
    "Остър бъбречен увреда",
    "Диабетна нефропатия",
    "Хипертонична нефропатия",
    "Гломерулонефрит",
    "Пиелонефрит",
    "Поликистозна бъбречна болест",
    "Нефролитиаза",
    "Нефротичен синдром",
  ],
  nevrologia: [
    "Исхемичен инсулт",
    "Хеморагичен инсулт",
    "Мигрена",
    "Епилепсия",
    "Болест на Паркинсон",
    "Алцхаймерова болест",
    "Множествена склероза – RRMS",
    "Множествена склероза – прогресивна форма",
    "Полиневропатия",
    "Радикулопатия",
    "Дискова херния",
  ],
  revmatologia: [
    "Ревматоиден артрит",
    "Остеоартрит",
    "Анкилозиращ спондилит",
    "Псориатичен артрит",
    "Подагра",
    "Системен лупус еритематозус",
    "Синдром на Сьогрен",
    "Васкулити – ANCA-асоциирани",
    "Остеопороза",
  ],
  hematologia: [
    "Желязодефицитна анемия",
    "Мегалобластна анемия",
    "Апластична анемия",
    "Хронична лимфоцитна левкемия",
    "Остра миелоидна левкемия",
    "Ходжкинов лимфом",
    "Неходжкинов лимфом",
    "Множествен миелом",
    "Тромбоцитопения",
    "Тромбофилия",
    "Хемофилия",
    "Полицитемия вера",
  ],
  onkologia: [
    "Карцином на млечната жлеза",
    "Недребноклетъчен рак на белия дроб",
    "Дребноклетъчен рак на белия дроб",
    "Колоректален карцином",
    "Простатен карцином",
    "Овариален карцином",
    "Цервикален карцином",
    "Хепатоцелуларен карцином",
    "Панкреасен аденокарцином",
    "Меланом",
    "Рак на бъбрека",
    "Рак на пикочния мехур",
  ],
  endokrinologia: [
    "Захарен диабет тип 1",
    "Захарен диабет тип 2",
    "Предиабет (Инсулинова резистентност)",
    "Хипотиреоидизъм",
    "Хипертиреоидизъм",
    "Тиреоидит на Хашимото",
    "Базедова болест",
    "Нодуларна гуша",
    "Затлъстяване",
    "Метаболитен синдром",
    "Хиперпаратиреоидизъм",
    "Остеопороза",
    "Хипофизен аденом",
  ],
  dermatologia: [
    "Атопичен дерматит",
    "Псориазис вулгарис",
    "Акне вулгарис",
    "Розацея",
    "Себореен дерматит",
    "Контактен дерматит",
    "Уртикария",
    "Гъбични кожни инфекции",
    "Херпес симплекс",
    "Херпес зостер",
    "Меланом",
    "Базоцелуларен карцином",
  ],
};

// Bulgarian cities list
const BULGARIAN_CITIES = [
  "София",
  "Пловдив",
  "Варна",
  "Бургас",
  "Русе",
  "Стара Загора",
  "Плевен",
  "Сливен",
  "Добрич",
  "Шумен",
  "Перник",
  "Хасково",
  "Враца",
  "Кюстендил",
  "Благоевград",
  "Пазарджик",
  "Велико Търново",
  "Ямбол",
  "Габрово",
  "Видин",
  "Монтана",
  "Ловеч",
  "Силистра",
  "Разград",
  "Търговище",
  "Смолян",
  "Кърджали",
].sort((a, b) => a.localeCompare(b, "bg"));

// Smoking status options
const SMOKING_OPTIONS = [
  { value: "", label: "Изберете" },
  { value: "never", label: "Никога не съм пушил/а" },
  { value: "former", label: "Бивш пушач" },
  { value: "current", label: "Пуша в момента" },
  { value: "occasional", label: "Пуша рядко/социално" },
];

// Gender options
const GENDER_OPTIONS = [
  { value: "", label: "Изберете" },
  { value: "male", label: "Мъж" },
  { value: "female", label: "Жена" },
  { value: "other", label: "Друго" },
  { value: "prefer_not_to_say", label: "Предпочитам да не отговарям" },
];

// Zod validation schemas for each step
const step1Schema = z.object({
  first_name: z.string().min(1, "Името е задължително"),
  last_name: z.string().min(1, "Фамилията е задължителна"),
  email: z.string().email("Невалиден имейл адрес"),
  phone: z.string().min(1, "Телефонът е задължителен"),
  birth_year: z.string().min(1, "Годината на раждане е задължителна"),
  gender: z.string().min(1, "Полът е задължителен"),
  city: z.string().min(1, "Градът е задължителен"),
});

const step2Schema = z.object({
  therapeutic_area: z.string().optional(),
  current_conditions: z.string().min(1, "Моля, изберете конкретно заболяване"),
  current_medications: z.string().optional(),
  smoking_status: z.string().optional(),
  additional_info: z.string().optional(),
  age_confirmation: z.boolean().refine((val) => val === true, {
    message: "Потвърдете, че сте навършили 18 години.",
  }),
  terms_accepted: z.boolean().refine((val) => val === true, {
    message: "Приемете Условията за ползване, за да продължите.",
  }),
  health_data_consent: z.boolean().refine((val) => val === true, {
    message: "Нужно е съгласие за обработване на данните за здравословното състояние.",
  }),
  future_trials_consent: z.boolean().optional(),
});

const STORAGE_KEY = "clinical_trial_form_data";

export default function ClinicalTrialMultistepForm({
  studyId,
  requireAuth = false,
}) {
  const {
    user,
    isAuthenticated,
    loading: authLoading,
    updateProfile,
    createApplication,
  } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [therapeuticAreas, setTherapeuticAreas] = useState([]);

  const userAreaSlug = user?.therapeutic_area || user?.acf_therapeutic_area || "";

  // Get the appropriate schema for current step
  const getCurrentSchema = () => {
    switch (currentStep) {
      case 1:
        return step1Schema;
      case 2:
        return step2Schema;
      default:
        return step1Schema;
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    getValues,
    trigger,
    setError: setFieldError,
  } = useForm({
    defaultValues: {
      current_conditions: "",
      current_medications: "",
      smoking_status: "",
      additional_info: "",
      age_confirmation: false,
      terms_accepted: false,
      health_data_consent: false,
      future_trials_consent: false,
      hp_field: "",
    },
  });

  const watchedFields = watch();
  const watchedTherapeuticArea = watch("therapeutic_area");

  // Diseases се изчисляват от текущо ИЗБРАНАТА терапевтична област в dropdown-а
  const selectedAreaSlug = watchedTherapeuticArea || userAreaSlug;
  const availableDiseases = DISEASES_BY_AREA[selectedAreaSlug] || [];

  // При смяна на терапевтична област нулираме избраната болест
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("oblast") || params.get("zabolyavane")) return;
    setValue("current_conditions", "");
  }, [watchedTherapeuticArea, setValue]);

  // Fetch therapeutic areas from API
  useEffect(() => {
    const fetchTherapeuticAreas = async () => {
      try {
        const response = await fetch(
          "https://zdraveibolest.admin-panels.com/wp-json/wp/v2/services?_fields=id,slug,title&per_page=100&orderby=date&order=desc"
        );
        if (response.ok) {
          const data = await response.json();
          setTherapeuticAreas(data);
          console.log("✅ Therapeutic areas loaded:", data);
        } else {
          console.error("Failed to fetch therapeutic areas:", response.status);
        }
      } catch (error) {
        console.error("Error fetching therapeutic areas:", error);
      }
    };
    fetchTherapeuticAreas();
  }, []);

  // Pre-fill form with user data on mount
  useEffect(() => {
    if (user && !authLoading) {
      setValue("age_confirmation", false);
      setValue("terms_accepted", false);
      setValue("health_data_consent", false);
      setValue("future_trials_consent", false);

      
      // Check if we have saved form data in session storage
      const savedData = sessionStorage.getItem(STORAGE_KEY);
      if (savedData) {
        try {
          const parsedData = JSON.parse(savedData);
          delete parsedData.privacy_consent;
          delete parsedData.age_confirmation;
          delete parsedData.terms_accepted;
          delete parsedData.health_data_consent;
          delete parsedData.future_trials_consent;
          delete parsedData.website;
          delete parsedData.hp_field;
          // Приложи sessionStorage данните
          Object.keys(parsedData).forEach((key) => {
            setValue(key, parsedData[key]);
          });
          // За всяко поле което е празно в sessionStorage (записано преди user данните да са заредени),
          // попълни от user обекта — readOnly полетата ВИНАГИ идват от user
          setValue("first_name", user.first_name || "");
          setValue("last_name", user.last_name || "");
          setValue("email", user.email || "");
          setValue("phone", parsedData.phone || user.phone || user.acf_phone_number || "");
          setValue("birth_year", parsedData.birth_year || user.birth_year || user.acf_birth_year || "");
          setValue("gender", parsedData.gender || user.gender || user.acf_gender || "");
          setValue("city", parsedData.city || user.city || user.acf_city || "");
          if (!new URLSearchParams(window.location.search).get("oblast")) {
            setValue("therapeutic_area", parsedData.therapeutic_area || user.therapeutic_area || user.acf_therapeutic_area || "");
          }
          if (!new URLSearchParams(window.location.search).get("zabolyavane")) {
            setValue("current_conditions", parsedData.current_conditions || user.current_conditions || user.acf_current_diseases || "");
          }
          setValue("current_medications", parsedData.current_medications || user.current_medications || user.acf_current_medications || "");
          setValue("smoking_status", parsedData.smoking_status || user.smoking_status || user.acf_smoking_status || "");
          setValue("additional_info", parsedData.additional_info || user.additional_info || user.acf_additional_health_info || "");
          return;
        } catch (e) {
          console.error("Error parsing saved form data:", e);
        }
      }

      // Otherwise, pre-fill with user data (check both with and without acf_ prefix)
      setValue("first_name", user.first_name || "");
      setValue("last_name", user.last_name || "");
      setValue("email", user.email || "");
      setValue("phone", user.phone || user.acf_phone_number || "");
      setValue("birth_year", user.birth_year || user.acf_birth_year || "");
      setValue("gender", user.gender || user.acf_gender || "");
      setValue("city", user.city || user.acf_city || "");
      if (!new URLSearchParams(window.location.search).get("oblast")) {
        setValue("therapeutic_area", user.therapeutic_area || user.acf_therapeutic_area || "");
      }
      if (!new URLSearchParams(window.location.search).get("zabolyavane")) {
        setValue("current_conditions", user.current_conditions || user.acf_current_diseases || "");
      }
      setValue("current_medications", user.current_medications || user.acf_current_medications || "");
      setValue("smoking_status", user.smoking_status || user.acf_smoking_status || "");
      setValue("additional_info", user.additional_info || user.acf_additional_health_info || "");
      
      console.log("✅ FORM PRE-FILLED with user data:", {
        birth_year: user.birth_year || user.acf_birth_year,
        city: user.city || user.acf_city,
        gender: user.gender || user.acf_gender,
        therapeutic_area: user.therapeutic_area || user.acf_therapeutic_area,
      });
    }
  }, [user, authLoading, setValue]);

  // Restore draft for guests (patients page, no auth)
  useEffect(() => {
    if (isAuthenticated || authLoading) return;
    const savedData = sessionStorage.getItem(STORAGE_KEY);
    if (!savedData) return;
    try {
      const parsedData = JSON.parse(savedData);
      delete parsedData.privacy_consent;
      delete parsedData.age_confirmation;
      delete parsedData.terms_accepted;
      delete parsedData.health_data_consent;
      delete parsedData.future_trials_consent;
      delete parsedData.website;
      delete parsedData.hp_field;
      const linkParams = new URLSearchParams(window.location.search);
      if (linkParams.get("oblast")) delete parsedData.therapeutic_area;
      if (linkParams.get("zabolyavane")) delete parsedData.current_conditions;
      Object.keys(parsedData).forEach((key) => {
        setValue(key, parsedData[key]);
      });
      setValue("age_confirmation", false);
      setValue("terms_accepted", false);
      setValue("health_data_consent", false);
      setValue("future_trials_consent", false);
      setValue("hp_field", "");
    } catch (e) {
      console.error("Error parsing saved form data:", e);
    }
  }, [isAuthenticated, authLoading, setValue]);

  // От линка „Кандидатствай“ на пилотната страница. След черновата, за да не я затрие.
  useEffect(() => {
    if (authLoading) return;
    const params = new URLSearchParams(window.location.search);
    const area = params.get("oblast");
    const disease = params.get("zabolyavane");
    if (area) setValue("therapeutic_area", area);
    const diseases = DISEASES_BY_AREA[area || watchedTherapeuticArea] || [];
    if (disease && diseases.includes(disease)) {
      setValue("current_conditions", disease);
    }
  }, [authLoading, watchedTherapeuticArea, setValue]);

  // Save form data to sessionStorage on every change
  useEffect(() => {
    if (Object.keys(watchedFields).length > 0) {
      const {
        privacy_consent,
        age_confirmation,
        terms_accepted,
        health_data_consent,
        future_trials_consent,
        website,
        hp_field,
        ...fieldsToSave
      } = watchedFields;
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fieldsToSave));
    }
  }, [watchedFields]);

  if (authLoading) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="animate-spin h-10 w-10 text-[#04737d]"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
          <p className="text-gray-600">Зареждане на профила...</p>
        </div>
      </div>
    );
  }

  // Auth required: show login/register prompt instead of an empty section
  if (requireAuth && !isAuthenticated) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
        <div className="text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-[#04737d]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-[#04737d]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Необходим е профил
          </h3>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Формата за кандидатстване е достъпна след вход или регистрация.
            Създайте безплатен профил, за да продължите.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#04737d] hover:bg-[#035057] text-white font-semibold rounded-lg transition-colors"
            >
              Регистрация
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#04737d] text-[#04737d] hover:bg-[#04737d]/5 font-semibold rounded-lg transition-colors"
            >
              Вход
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const identityLocked = isAuthenticated;
  const identityFieldClass = identityLocked
    ? "w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
    : "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white";

  const handleNext = async () => {
    if (currentStep === 1) {
      try {
        step1Schema.parse(getValues());
      } catch (err) {
        if (err.errors) {
          err.errors.forEach((validationError) => {
            const fieldName = validationError.path[0];
            setFieldError(fieldName, {
              type: "manual",
              message: validationError.message,
            });
          });
        }
        return;
      }
    } else {
      const isValid = await trigger();
      if (!isValid) return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, 2));
    setError("");
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setError("");
  };

  const onSubmit = async (data) => {
    // ВАЖНО: Submit само ако сме на стъпка 2!
    if (currentStep !== 2) {
      console.log("⚠️ Submit prevented - not on step 2");
      return;
    }

    // Валидирай с step2Schema
    try {
      step2Schema.parse(data);
    } catch (err) {
      if (err.errors) {
        err.errors.forEach((validationError) => {
          const fieldName = validationError.path[0];
          setFieldError(fieldName, { type: "manual", message: validationError.message });
        });
      }
      setError("Моля, попълнете всички задължителни полета правилно.");
      setSubmitting(false);
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      console.log("📤 MULTISTEP FORM - Изпращане на данни:", data);

      if (isAuthenticated) {
        const profilePayload = {
          ...(data.first_name ? { first_name: data.first_name } : {}),
          ...(data.last_name ? { last_name: data.last_name } : {}),
          acf_phone_number: data.phone || "",
          acf_birth_year: data.birth_year || "",
          acf_gender: data.gender || "",
          acf_city: data.city || "",
          acf_therapeutic_area: data.therapeutic_area || "",
          acf_current_diseases: data.current_conditions || "",
          acf_current_medications: data.current_medications || "",
          acf_smoking_status: data.smoking_status || "",
          acf_additional_health_info: data.additional_info || "",
        };

        console.log("📤 UPDATE PROFILE - Payload:", profilePayload);

        const profileResult = await updateProfile(profilePayload);

        console.log("📥 UPDATE PROFILE - Result:", profileResult);

        if (!profileResult.success) {
          throw new Error(
            profileResult.error || "Грешка при обновяване на профила"
          );
        }
      }

      const applicationData = {
        target_study_id: studyId || 0,
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email || user?.email || "",
        phone: data.phone || user?.phone || user?.acf_phone_number || "",
        birth_year: data.birth_year || user?.birth_year || user?.acf_birth_year || "",
        gender: data.gender || user?.gender || user?.acf_gender || "",
        city: data.city || user?.city || user?.acf_city || "",
        therapeutic_area: data.therapeutic_area || "",
        current_diseases: data.current_conditions || user?.current_conditions || user?.acf_current_diseases || "",
        current_medications: data.current_medications || user?.current_medications || user?.acf_current_medications || "",
        smoking_status: data.smoking_status || user?.smoking_status || user?.acf_smoking_status || "",
        additional_health_info: data.additional_info || user?.additional_info || user?.acf_additional_health_info || "",
        ...consentSubmission(data, "patient"),
      };

      if (isAuthenticated) {
        applicationData.applicant_id = user.id || user.user_id;
      }

      const applicationResult = await createApplication(applicationData);

      if (!applicationResult.success) {
        throw new Error(
          applicationResult.error || "Грешка при създаване на кандидатурата"
        );
      }

      // Clear saved form data
      sessionStorage.removeItem(STORAGE_KEY);

      setSuccess(true);
    } catch (err) {
      console.error("Form submission error:", err);
      setError(err.message || "Възникна грешка. Моля, опитайте отново.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewApplication = () => {
    // Запазваме текущите стойности на формата преди ресет
    // (handleSubmit не ресетва формата, така те са налични)
    const prevValues = getValues();

    setSuccess(false);
    setCurrentStep(1);
    setError("");
    sessionStorage.removeItem(STORAGE_KEY);

    // За всяко поле: приоритет е user обекта, fallback — стойността от предишната попълнена форма
    setValue("first_name", user?.first_name || prevValues.first_name || "");
    setValue("last_name", user?.last_name || prevValues.last_name || "");
    setValue("email", user?.email || prevValues.email || "");
    setValue("phone", user?.phone || user?.acf_phone_number || prevValues.phone || "");
    setValue("birth_year", user?.birth_year || user?.acf_birth_year || prevValues.birth_year || "");
    setValue("gender", user?.gender || user?.acf_gender || prevValues.gender || "");
    setValue("city", user?.city || user?.acf_city || prevValues.city || "");
    setValue("therapeutic_area", user?.therapeutic_area || user?.acf_therapeutic_area || prevValues.therapeutic_area || "");
    setValue("current_conditions", user?.current_conditions || user?.acf_current_diseases || "");
    setValue("current_medications", user?.current_medications || user?.acf_current_medications || "");
    setValue("smoking_status", user?.smoking_status || user?.acf_smoking_status || "");
    setValue("additional_info", user?.additional_info || user?.acf_additional_health_info || "");
    setValue("age_confirmation", false);
    setValue("terms_accepted", false);
    setValue("health_data_consent", false);
    setValue("future_trials_consent", false);
    setValue("hp_field", "");
  };

  if (success) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Благодарим Ви!
          </h3>
          <p className="text-gray-600 max-w-md mx-auto mb-6">
            Вашата заявка за клинично изпитване е изпратена успешно. Ще се
            свържем с Вас в най-кратък срок.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              type="button"
              onClick={handleNewApplication}
              className="px-8 py-3 bg-[#04737d] hover:bg-[#035057] text-white font-medium rounded-lg transition-colors"
            >
              Кандидатствай за друго проучване
            </button>
            <a
              href="/klinichni-prouchvaniya/nameri-klinichno-prouchvane"
              className="px-8 py-3 border-2 border-[#04737d] text-[#04737d] hover:bg-[#04737d] hover:text-white font-medium rounded-lg transition-colors"
            >
              Разгледай проучвания
            </a>
          </div>
        </div>
      </div>
    );
  }

  const progress = (currentStep / 2) * 100;

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          Намерете клиничното изпитване
        </h2>
        <div className="w-16 h-1 bg-[#04737d] mx-auto rounded-full"></div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Стъпка {currentStep} от 2
          </span>
          <span className="text-sm font-medium text-gray-700">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <motion.div
            className="bg-[#04737d] h-2.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Step Labels */}
        <div className="flex justify-around mt-4 max-w-md mx-auto">
          <div
            className={`flex flex-col items-center ${
              currentStep >= 1 ? "text-[#04737d]" : "text-gray-400"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                currentStep >= 1
                  ? "bg-[#04737d] text-white"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              1
            </div>
            <span className="text-sm font-medium">Лични данни</span>
          </div>
          <div
            className={`flex flex-col items-center ${
              currentStep >= 2 ? "text-[#04737d]" : "text-gray-400"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                currentStep >= 2
                  ? "bg-[#04737d] text-white"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              2
            </div>
            <span className="text-sm font-medium">Здравна информация</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      <form
        className="relative"
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={(e) => {
        if (e.key === 'Enter' && currentStep !== 2) {
          e.preventDefault();
        }
      }}>
        <div
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="hp_field">Оставете празно</label>
          <input
            type="text"
            id="hp_field"
            tabIndex={-1}
            autoComplete="off"
            readOnly
            {...register("hp_field")}
          />
        </div>
        <AnimatePresence mode="wait">
          {/* Step 1: Personal Information + Demographics */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="first_name"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Име <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="first_name"
                    {...register("first_name")}
                    readOnly={identityLocked}
                    className={identityFieldClass}
                  />
                  {errors.first_name && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.first_name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="last_name"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Фамилия <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="last_name"
                    {...register("last_name")}
                    readOnly={identityLocked}
                    className={identityFieldClass}
                  />
                  {errors.last_name && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.last_name.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Имейл <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register("email")}
                    readOnly={identityLocked}
                    className={identityFieldClass}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Телефон <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    {...register("phone")}
                    readOnly={identityLocked}
                    className={identityFieldClass}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-4">
                  Допълнителна информация за по-добро съответствие с клиничните проучвания
                </p>
                
                <div>
                  <label
                    htmlFor="birth_year"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Година на раждане <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    id="birth_year"
                    {...register("birth_year")}
                    min="1920"
                    max={new Date().getFullYear()}
                    className={`w-full px-4 py-3 border ${
                      errors.birth_year ? "border-red-300" : "border-gray-300"
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white`}
                    placeholder="1985"
                  />
                  {errors.birth_year && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.birth_year.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label
                      htmlFor="gender"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Пол <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="gender"
                      {...register("gender")}
                      className={`w-full px-4 py-3 border ${
                        errors.gender ? "border-red-300" : "border-gray-300"
                      } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white appearance-none cursor-pointer`}
                    >
                      {GENDER_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.gender && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.gender.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Град <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="city"
                      {...register("city")}
                      className={`w-full px-4 py-3 border ${
                        errors.city ? "border-red-300" : "border-gray-300"
                      } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white appearance-none cursor-pointer`}
                    >
                      <option value="">Изберете</option>
                      {BULGARIAN_CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                    {errors.city && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Medical Information */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="therapeutic_area"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  За коя болест проявявате интерес?{" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  id="therapeutic_area"
                  {...register("therapeutic_area")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white appearance-none cursor-pointer"
                >
                  <option value="">Изберете терапевтична област</option>
                  {therapeuticAreas.map((area) => (
                    <option key={area.id} value={area.slug}>
                      {area.title.rendered}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-gray-500">
                  Тази информация ни помага да Ви предоставим по-качествена
                  и персонализирана информация за клиничните проучвания,
                  които могат да Ви бъдат полезни.
                </p>
              </div>

              <div>
                <label
                  htmlFor="current_conditions"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Настоящи заболявания <span className="text-red-500">*</span>
                </label>
                {availableDiseases.length > 0 ? (
                  <select
                    id="current_conditions"
                    {...register("current_conditions")}
                    className={`w-full px-4 py-3 border ${
                      errors.current_conditions ? "border-red-300" : "border-gray-300"
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white appearance-none cursor-pointer`}
                  >
                    <option value="">Изберете заболяване</option>
                    {availableDiseases.map((disease) => (
                      <option key={disease} value={disease}>
                        {disease}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    id="current_conditions"
                    {...register("current_conditions")}
                    className={`w-full px-4 py-3 border ${
                      errors.current_conditions ? "border-red-300" : "border-gray-300"
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white`}
                    placeholder="Напишете Вашето заболяване..."
                  />
                )}
                {errors.current_conditions && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.current_conditions.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="current_medications"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Прием на медикаменти
                </label>
                <input
                  type="text"
                  id="current_medications"
                  {...register("current_medications")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white"
                  placeholder="Напр. метформин, лизиноприл..."
                />
              </div>

              <div>
                <label
                  htmlFor="smoking_status"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Пушене
                </label>
                <select
                  id="smoking_status"
                  {...register("smoking_status")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white appearance-none cursor-pointer"
                >
                  {SMOKING_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="additional_info"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Допълнителна здравна информация/коментар
                </label>
                <textarea
                  id="additional_info"
                  {...register("additional_info")}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04737d] focus:border-transparent transition-all bg-white resize-none"
                  placeholder="Споделете допълнителна информация, която смятате за важна..."
                />
              </div>

              <ApplicationConsentFields
                idPrefix="patient"
                register={register}
                errors={errors}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="mt-8 flex flex-col gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={`px-6 py-3 border border-gray-300 rounded-lg font-medium transition-all ${
              currentStep === 1
                ? "opacity-50 cursor-not-allowed text-gray-400"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            Назад
          </button>

          <p className="text-center text-xs font-bold leading-relaxed text-gray-600 sm:flex-1 sm:px-4">
            Регистрацията не ви обвързва с участие в клинично проучване. Вашите
            лични данни се обработват и съхраняват при спазване на изискванията
            на Общия регламент за защита на данните (GDPR).
          </p>

          {currentStep < 2 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-8 py-3 bg-[#04737d] hover:bg-[#035057] text-white font-medium rounded-lg transition-colors"
            >
              Напред
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="px-10 py-3 bg-[#f5a524] hover:bg-[#e09000] text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Изпращане..." : "Завърши кандидатурата"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
