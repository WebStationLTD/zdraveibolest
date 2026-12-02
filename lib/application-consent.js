export const APPLICATION_CONSENT_VERSION = "2026-12-01";

export const APPLICATION_CONSENT = {
  version: APPLICATION_CONSENT_VERSION,
  notice:
    "„Диагностично-консултативен център Конвекс“ ООД обработва въведените данни, за да прецени дали е възможно да отговаряте на условията за участие в клинично изпитване и да се свърже с Вас по този повод.",
  age: "Потвърждавам, че съм навършил/а 18 години.",
  terms: "Запознах се и приемам Условията за ползване.",
  health:
    "Изрично се съгласявам „Диагностично-консултативен център Конвекс“ ООД да обработва предоставените от мен данни относно здравословното ми състояние с цел извършване на предварителна оценка дали е възможно да отговарям на условията за участие в клинично изпитване и за осъществяване на контакт с мен във връзка с такава възможност. Запознат/а съм с Политиката за поверителност и с правото си да оттегля съгласието си по всяко време.",
  future:
    "Желая да получавам информация и да бъда търсен/а и относно бъдещи клинични изпитвания, за които предоставената от мен информация показва, че е възможно да отговарям на първоначалните условия за участие.",
};

export const consentDefaults = {
  age_confirmation: false,
  terms_accepted: false,
  health_data_consent: false,
  future_trials_consent: false,
};

export function consentSubmission(data, form) {
  return {
    age_confirmation: data.age_confirmation === true,
    terms_accepted: data.terms_accepted === true,
    health_data_consent: data.health_data_consent === true,
    future_trials_consent: data.future_trials_consent === true,
    consent_form: form,
    consent_version: APPLICATION_CONSENT_VERSION,
  };
}
