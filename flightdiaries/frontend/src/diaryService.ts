import axios from "axios";
import type { DiaryEntry, NewDiaryEntry, ValidationError } from "./types";

const baseUrl = "http://localhost:3000/api/diaries";

const getAll = () => {
  return axios.get<DiaryEntry[]>(baseUrl).then((response) => response.data);
};

const create = async (object: NewDiaryEntry) => {
  try {
    const response = await axios.post<DiaryEntry>(baseUrl, object);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError<ValidationError>(error)) {
      const validationErrors = error.response?.data.error;
      console.log(validationErrors);

      if (validationErrors && validationErrors.length > 0) {
        throw new Error(
          validationErrors[0].message + " of type " + validationErrors[0].path,
          { cause: error }
        );
      }

      throw new Error(error.message, { cause: error });
    }

    throw new Error("Unexpected error", { cause: error });
  }
};

export default { getAll, create };
