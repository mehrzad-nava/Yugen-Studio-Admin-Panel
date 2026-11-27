import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getDepartmentList } from "../../../../../core/services/department/department.service";
import { addTerm } from "../../../../../core/services/term/term.service";
import toast from "react-hot-toast";
import TermFormModal from "./TermFormModal";

const AddTermModal = ({ open, toggle }) => {
  const queryClient = useQueryClient();
  const { data: departments } = useQuery({
    queryKey: ["department", "list"],
    queryFn: getDepartmentList,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    enabled: open,
  });

  const { mutate: createTerm, isPending } = useMutation({
    mutationFn: addTerm,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "ترم با موفقیت اضافه شد");
      await queryClient.invalidateQueries({
        queryKey: ["term", "list"],
      });
      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "افزودن ترم ناموفق بود");
    },
  });

  return (
    <TermFormModal
      open={open}
      toggle={toggle}
      title="افزودن ترم"
      submitText="افزودن ترم"
      initialValues={{
        termName: "",
        departmentId: "",
        startDate: "",
        endDate: "",
      }}
      departments={departments}
      onSubmit={(values) => createTerm(values)}
      isPending={isPending}
    />
  );
};

export default AddTermModal;
