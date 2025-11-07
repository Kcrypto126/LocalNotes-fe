import { enqueueSnackbar } from "notistack";
import { useState } from "react";
import homeService from "~/http/home-api/home.service";
import type { CreateListDTO } from "~/http/list-api/types";
import useSWR from "swr";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import businessService from "~/http/business-api/business.service";
import listService from "~/http/list-api/list.service";
import { useListStore } from "~/stores/listStore";

export function useDraft() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const h = useListStore()
  const publish = async (dto: CreateListDTO) => {
    setLoading(true);
    const { data, error } = await listService.createList(dto);
    if (error) {
      console.log(error.messsage);
      setSuccess(false);
      setLoading(false);
      console.log(success, loading);
      enqueueSnackbar({
        variant: "error",
        message: error?.messsage,
      });
      return { error };
    }
    if (data) {
      h.setSuccess(true)
      setLoading(false);
      h.resetStepOneData()
    }
    console.log(success, loading, "Second one");
    setLoading(false);
    return { data: data?.data ?? null };
  };

  const { data: businesses } = useSWR(
    "businessService.fetchBusiness" + 1,
    SWRFetcher(() => businessService.fetchBusiness())
  );
  const {
    data: categories,
    isLoading,
    error,
  } = useSWR(
    "homeSrevice.fetchCategories" + 1,
    SWRFetcher(() => homeService.fetchCategories())
  );
  console.log(categories?.data);
  console.log(categories)
  return {
    publish,
    loading,
    success,
    business: businesses?.data,
    isLoading,
    categories: categories?.data,
  };
}
