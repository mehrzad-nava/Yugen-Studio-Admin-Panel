import { useMutation, useQueryClient } from "@tanstack/react-query";
import SocialGroupFormModal from "./SocialGroupFormModal";
import { updateCourseSocialGroupWithId } from "../../../../../../core/services/course/course-social-group/course-social-group.service";
import toast from "react-hot-toast";

const EditSocialGroupModal = ({ open, toggle, group }) => {
  const queryClient = useQueryClient();

  const { mutate: editSocialGroup, isPending } = useMutation({
    mutationFn: updateCourseSocialGroupWithId,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "گروه مجازی ویرایش شد");

      await queryClient.invalidateQueries({
        queryKey: ["course", "socialGroups"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "ویرایش گروه مجازی ناموفق بود",
      );
    },
  });
  return (
    <SocialGroupFormModal
      open={open}
      toggle={toggle}
      title="ویرایش گروه مجازی"
      submitText="ذخیره تغییرات"
      initialValues={{
        id: group?.id ?? "",
        groupName: group?.groupName ?? "",
        groupLink: group?.groupLink ?? "",
        courseId: group?.courseId ?? "",
      }}
      onSubmit={(values) => {
        editSocialGroup(values);
      }}
      isPending={isPending}
      isEdit
    />
  );
};

export default EditSocialGroupModal;
