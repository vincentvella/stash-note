import queryString from "query-string";
import { tenorApi } from "../constants";

export class TenorError extends Error {
  code: string;
  constructor(message: string, code: string) {
    super(message);
    this.code = code;
  }
}

export async function request<T>(
  endpoint: string,
  params: Record<string, unknown>,
): Promise<T | TenorError> {
  const query = queryString.stringify({
    ...params,
    key: process.env.EXPO_PUBLIC_TENOR_KEY ?? "",
    media_filter: "gif",
  });
  const url = `${tenorApi}/${endpoint}?${query}`;
  try {
    const response = await fetch(url);
    const code = response.status;

    if (code !== 200) {
      throw new TenorError(
        `# [TenorJS] Could not send request @ ${endpoint} - Status Code: ${code}`,
        "ERR_REQ_SEND",
      );
    }

    try {
      const jsonData = await response.json();
      if (endpoint.includes("categories")) {
        return handleCategoryResponse(jsonData) as T;
      } else {
        return handleResponse(jsonData) as T;
      }
    } catch (err) {
      throw new TenorError(
        `# [TenorJS] Failed to parse retrieved JSON. Error: ${err}`,
        "ERR_JSON_PARSE",
      );
    }
  } catch (error) {
    return error as TenorError;
  }
}

function handleCategoryResponse(response: {
  tags: [{ title?: string; created: number; created_stamp: number }];
}) {
  const res = response.tags;
  for (let data of Object.values(res)) {
    if (!data.title) {
      data.title = "Untitled";
    }

    data.created_stamp = data.created;
  }
  return res;
}

function handleResponse(response: { results: [{ title?: string }] }) {
  const res = response.results;
  for (let data of Object.values(res)) {
    if (!data.title) {
      data.title = "Untitled";
    }
  }
  return res;
}
