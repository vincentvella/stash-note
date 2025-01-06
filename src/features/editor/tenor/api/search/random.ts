import { Gif } from "../../types";
import { TenorError, request } from "../request";

export async function random(
  key: string,
  filter: string,
  limit: number = 30,
  locale: string = "en_US",
) {
  const response = await request<Gif[]>("search", {
    q: key,
    limit,
    locale,
    contentfilter: filter,
    random: true,
  });

  if (response instanceof TenorError) {
    throw response;
  }

  return response;
}
