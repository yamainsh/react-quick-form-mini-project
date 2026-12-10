import { useState } from "react";
import SurveyForm from "./components/SurveyForm";
import SurveyHeader from "./components/SurveyHeader";
import SurveySummary from "./components/SurveySummary";
import { INITIAL_FORM_DATA, MOVIES } from "./constants/movies";
import { validateSurveyForm } from "./utils/validation";

export default function App() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateSurveyForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitted(true);
    }
  };

  const handleRestart = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
      <section className="rounded-lg border border-slate-200 bg-white text-slate-950 w-full max-w-md shadow-lg overflow-hidden">
        <SurveyHeader />
        {isSubmitted ? (
          <SurveySummary formData={formData} onRestart={handleRestart} />
        ) : (
          <SurveyForm
            formData={formData}
            errors={errors}
            movies={MOVIES}
            onFieldChange={handleFieldChange}
            onReset={handleReset}
            onSubmit={handleSubmit}
          />
        )}
      </section>
    </main>
  );
}
