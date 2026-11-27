import { useMutation, useQueryClient } from "@tanstack/react-query";
import BuildingFormModal from "./BuildingFormModal";
import { updateBuildingWithId } from "../../../../core/services/building/building.service";
import toast from "react-hot-toast";

const EditBuildingModal = ({ open, toggle, building }) => {
  const queryClient = useQueryClient();

  const { mutate: updateBuilding, isPending } = useMutation({
    mutationFn: updateBuildingWithId,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "ساختمان ویرایش شد");

      await queryClient.invalidateQueries({
        queryKey: ["building", "list"],
      });

      toggle();
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "ویرایش ساختمان ناموفق بود",
      );
    },
  });

  return (
    <BuildingFormModal
      open={open}
      toggle={toggle}
      title="ویرایش ساختمان"
      submitText="ذخیره تغییرات"
      initialValues={{
        id: building?.id ?? "",
        buildingName: building?.buildingName ?? "",
        floor: building?.floor ?? "",
        latitude: building?.latitude ?? "",
        longitude: building?.longitude ?? "",
        active: building?.active ?? false,
      }}
      onSubmit={(values) => {
        updateBuilding({
          ...values,
          floor: Number(values.floor),
        });
      }}
      isPending={isPending}
      isEdit
    />
  );
};

export default EditBuildingModal;
