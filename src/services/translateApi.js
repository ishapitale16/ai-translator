import axios from "axios";

export const translateText = async (
  text,
  sourceLang,
  targetLang
) => {
  const response = await axios.request({
    method: "POST",
    url: "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
    headers: {
      "content-type": "application/json",
      "X-RapidAPI-Key": import.meta.env.VITE_RAPID_API_KEY,
      "X-RapidAPI-Host": "google-translate113.p.rapidapi.com",
    },
    data: {
      from: sourceLang,
      to: targetLang,
      text,
    },
  });

  return response.data.trans;
};