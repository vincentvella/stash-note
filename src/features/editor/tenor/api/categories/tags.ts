import { Filter } from "../../types";
import { TenorError, request } from "../request";

export type Category = {
  id?: undefined;
  searchterm: string;
  path: string;
  image: string;
  name: string;
};

export async function tags(
  type: string,
  filter: Filter,
  locale: string = "en_US",
) {
  const response = await request<Category[]>("categories", {
    type,
    locale,
    contentfilter: filter,
  });

  if (response instanceof TenorError) {
    console.log("error", response);
    throw response;
  }

  return response;
}
