import { useMutation, useQueryClient } from "@tanstack/react-query";
import BuildingFormModal from "./BuildingFormModal";
import { createBuilding } from "../../../../core/services/building/building.service";
import toast from "react-hot-toast";

const AddBuildingModal = ({ open, toggle }) => {
  const queryClient = useQueryClient();

  const { mutate: addBuilding, isPending } = useMutation({
    mutationFn: createBuilding,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "ساختمان اضافه شد");

      await queryClient.invalidateQueries({
        queryKey: ["building", "list"],
      });

      toggle();
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "افزودن ساختمان ناموفق بود",
      );
    },
  });

  return (
    <BuildingFormModal
      open={open}
      toggle={toggle}
      title="افزودن ساختمان"
      submitText="افزودن ساختمان"
      initialValues={{
        buildingName: "",
        floor: "",
        latitude: "",
        longitude: "",
      }}
      onSubmit={(values) => {
        addBuilding({
          ...values,
          floor: Number(values.floor),
        });
      }}
      isPending={isPending}
    />
  );
};

export default AddBuildingModal;
