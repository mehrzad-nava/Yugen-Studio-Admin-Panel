import { useMutation, useQueryClient } from "@tanstack/react-query";
import SocialGroupFormModal from "./SocialGroupFormModal";
import { addCourseSocialGroup } from "../../../../../../core/services/course/course-social-group/course-social-group.service";
import toast from "react-hot-toast";

const AddSocialGroupModal = ({ open, toggle, CourseId }) => {
  const queryClient = useQueryClient();

  const { mutate: addSocialGroup, isPending } = useMutation({
    mutationFn: addCourseSocialGroup,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "گروه مجازی اضافه شد");

      await queryClient.invalidateQueries({
        queryKey: ["course", "socialGroups"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "افزودن گروه مجازی ناموفق بود",
      );
    },
  });

  return (
    <SocialGroupFormModal
      open={open}
      toggle={toggle}
      title="افزودن گروه مجازی"
      submitText="افزودن گروه"
      initialValues={{
        groupName: "",
        groupLink: "",
        courseId: CourseId,
      }}
      onSubmit={(values) => {
        addSocialGroup(values);
      }}
      isPending={isPending}
    />
  );
};

export default AddSocialGroupModal;
