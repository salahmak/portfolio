import useLanguage from '../../hooks/useLanguage';
import { LANGUAGES, LANGUAGE_NAMES } from '../../i18n/languages';

// Cycles through the supported languages; shows the one you'd switch to.
const LanguageToggle = () => {
  const { language, setLanguage, t } = useLanguage();
  const next = LANGUAGES[(LANGUAGES.indexOf(language) + 1) % LANGUAGES.length];
  const label = `${t.switchLanguage} ${LANGUAGE_NAMES[next]}`;

  return (
    <button
      onClick={() => setLanguage(next)}
      className="panel label-mono flex h-10 w-10 items-center justify-center transition-all duration-150 hover:bg-accent hover:text-bone"
      aria-label={label}
      title={label}
      lang={next}
    >
      {next.toUpperCase()}
    </button>
  );
};

export default LanguageToggle;
