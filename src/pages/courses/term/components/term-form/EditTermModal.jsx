import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTerm } from "../../../../../core/services/term/term.service";
import toast from "react-hot-toast";
import TermFormModal from "./TermFormModal";

const EditTermModal = ({ open, toggle, term }) => {
  const queryClient = useQueryClient();

  const { mutate: editTerm, isPending } = useMutation({
    mutationFn: updateTerm,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "ترم با موفقیت ویرایش شد");
      await queryClient.invalidateQueries({
        queryKey: ["term", "list"],
      });
      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "ویرایش ترم ناموفق بود");
    },
  });

  return (
    <TermFormModal
      open={open}
      toggle={toggle}
      title="ویرایش اطلاعات ترم"
      submitText="ذخیره تغییرات"
      initialValues={{
        id: term?.id ?? "",
        termName: term?.termName ?? "",
        startDate: term?.startDate ?? "",
        endDate: term?.endDate ?? "",
        expire: term?.expire ?? false,
      }}
      onSubmit={(values) => editTerm(values)}
      isPending={isPending}
      isEdit
    />
  );
};

export default EditTermModal;
