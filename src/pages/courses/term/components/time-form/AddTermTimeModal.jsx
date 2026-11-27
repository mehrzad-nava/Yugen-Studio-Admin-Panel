import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import TermTimeFormModal from "./TermTimeFormModal";
import { addTermCloseDate } from "../../../../../core/services/term/term.service";

const AddTermTimeModal = ({ open, toggle, terms }) => {
  const queryClient = useQueryClient();

  const { mutate: addTime, isPending } = useMutation({
    mutationFn: addTermCloseDate,
    onSuccess: async (response, variables) => {
      toast.success(response?.data?.message || "زمان بسته بودن ترم اضافه شد");

      queryClient.invalidateQueries({
        queryKey: ["term", "details", variables.termId],
      });

      await queryClient.invalidateQueries({
        queryKey: ["term", "list"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "افزودن زمان ناموفق بود");
    },
  });

  return (
    <TermTimeFormModal
      open={open}
      toggle={toggle}
      title="افزودن زمان بسته بودن"
      submitText="ثبت"
      initialValues={{
        termId: "",
        startCloseDate: "",
        endCloseDate: "",
        closeReason: "",
      }}
      terms={terms}
      onSubmit={(values) => addTime(values)}
      isPending={isPending}
    />
  );
};

export default AddTermTimeModal;
