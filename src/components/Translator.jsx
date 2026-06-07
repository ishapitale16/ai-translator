import { useState } from "react";
import { translateText } from "../services/translateApi";
import { FaCopy, FaVolumeUp, FaExchangeAlt } from "react-icons/fa";

const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "Hindi" },
  { code: "mr", name: "Marathi" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "ru", name: "Russian" },
  { code: "ar", name: "Arabic" },
  { code: "zh-cn", name: "Chinese" },
  { code: "pt", name: "Portuguese" },
  { code: "tr", name: "Turkish" },
];

const Translator = () => {
  const [text, setText] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("en");
  const [targetLanguage, setTargetLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) return;

    try {
      setLoading(true);

      const result = await translateText(
        text,
        sourceLanguage,
        targetLanguage
      );

      setTranslatedText(result);
    } catch (error) {
      console.error(error);
      alert("Translation failed");
    } finally {
      setLoading(false);
    }
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);

    setText(translatedText);
    setTranslatedText(text);
  };

  const copyTranslation = () => {
    navigator.clipboard.writeText(translatedText);
    alert("Copied to clipboard!");
  };

  const speakTranslation = () => {
    if (!translatedText) return;

    const speech = new SpeechSynthesisUtterance(translatedText);

    const languageMap = {
      en: "en-US",
      hi: "hi-IN",
      mr: "mr-IN",
      fr: "fr-FR",
      es: "es-ES",
      de: "de-DE",
      it: "it-IT",
      ja: "ja-JP",
      ko: "ko-KR",
      ru: "ru-RU",
      ar: "ar-SA",
      "zh-cn": "zh-CN",
      pt: "pt-PT",
      tr: "tr-TR",
    };

    speech.lang = languageMap[targetLanguage] || "en-US";

    window.speechSynthesis.speak(speech);
  };

  return (
    <div className="bg-white/95 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.25)] rounded-3xl p-8 md:p-10 w-full max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          AI Language Translator
        </h1>

        <p className="text-gray-500 mt-2">
          Translate between multiple languages instantly
        </p>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text..."
        className="w-full h-40 border border-gray-200 rounded-2xl p-4 focus:outline-none focus:ring-4 focus:ring-indigo-200 transition"
      />

      <div className="flex justify-end mt-2">
        <p className="text-sm text-gray-500">
          Characters: {text.length}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-5">
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            From Language
          </label>

          <select
            value={sourceLanguage}
            onChange={(e) => setSourceLanguage(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-700">
            To Language
          </label>
          <select
            value={targetLanguage}
            onChange={(e) => setTargetLanguage(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button
        onClick={swapLanguages}
        className="flex items-center gap-2 mx-auto mt-5 px-5 py-2.5 bg-indigo-100 text-indigo-700 rounded-xl hover:bg-indigo-200 transition">
        <FaExchangeAlt />
        Swap Languages
      </button>
      <button
        onClick={handleTranslate}
        disabled={loading}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-[1.02] transition text-white py-3 rounded-xl mt-6 font-semibold shadow-lg">
        {loading ? "Translating..." : "Translate"}
      </button>
      <div className="mt-6 p-5 border border-gray-200 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-lg">
            Translation
          </h2>
          {translatedText && (
            <div className="flex gap-4">
              <button
                onClick={speakTranslation}
                className="text-green-600 hover:text-green-800"
                title="Listen" >
                <FaVolumeUp size={18} />
              </button>
              <button
                onClick={copyTranslation}
                className="text-blue-600 hover:text-blue-800"
                title="Copy">
                <FaCopy size={18} />
              </button>
            </div> )}
        </div>
        <p className="text-gray-700 break-words text-lg">
          {translatedText ||
            "Your translated text will appear here..."}
        </p>
      </div>
      <div className="mt-8 text-center text-sm text-gray-400">
        Built with React • Tailwind CSS • RapidAPI
      </div>
    </div>
  );
};
export default Translator;