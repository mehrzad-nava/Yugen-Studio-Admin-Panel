import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import TermTimeFormModal from "./TermTimeFormModal";
import {
  getTermWithId,
  updateTermCloseDate,
} from "../../../../../core/services/term/term.service";

const EditTermTimeModal = ({ open, toggle, term }) => {
  const queryClient = useQueryClient();
//   const { data: termDetails, isPending: isFetching } = useQuery({
//     queryKey: ["term", "details", term?.id],
//     queryFn: () => getTermWithId({ Id: term.id }),
//     select: (response) => response.data,
//     staleTime: 1000 * 60 * 10,
//     enabled: open,
//   });

  const { mutate: editTime, isPending } = useMutation({
    mutationFn: updateTermCloseDate,
    onSuccess: async (response, variables) => {
      toast.success(response?.data?.message || "زمان بسته بودن ترم ویرایش شد");

      queryClient.invalidateQueries({
        queryKey: ["term", "list"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["term", "details", variables.termId],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "ویرایش زمان ناموفق بود");
    },
  });

//   console.log(termDetails);
  console.log(term?.id);

  return (
    <TermTimeFormModal
      open={open}
      toggle={toggle}
      title="ویرایش زمان بسته بودن"
      submitText="ذخیره تغییرات"
      initialValues={{
        id: term?.id ?? "",
        termId: term?.id ?? "",
        startCloseDate: "",
        endCloseDate: "",
        closeReason: "",
      }}
      onSubmit={(values) => editTime(values)}
      isPending={isPending}
      isEdit
    />
  );
};
export default EditTermTimeModal;
