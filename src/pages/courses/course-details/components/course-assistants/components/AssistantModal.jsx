import { useState } from "react";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import { useUsers } from "../../../../../../hooks/useUsers";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Label,
} from "reactstrap";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addCourseAssistance,
  updateCourseAssistanceWithId,
} from "../../../../../../core/services/course/course-assistance/course-assistance.service";
import toast from "react-hot-toast";

const AssistantModal = ({ open, toggle, CourseId, assistant, assistants }) => {
  const isEdit = Boolean(assistant);

  const queryClient = useQueryClient();
  const { mutate: saveAssistant, isPending: isSaving } = useMutation({
    mutationFn: isEdit ? updateCourseAssistanceWithId : addCourseAssistance,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "تغییرات ذخیره شد");

      await queryClient.invalidateQueries({
        queryKey: ["course", "assistants"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "ذخیره تغییرات ناموفق بود");
    },
  });

  const [selectedUserId, setSelectedUserId] = useState(
    assistant?.userId ?? null,
  );

  const { data: users, isPending } = useUsers({
    PageNumber: 1,
    RowsOfPage: 1000,
  });

  const assistantIds = assistants
    ?.filter((el) => el.courseId === CourseId)
    .map((el) => el.userId);

  const userOptions =
    users?.listUser
      ?.filter(
        (user) =>
          user.active &&
          !user.isDelete &&
          (user.roles?.includes("admin") || user.roles?.includes("teacher")) &&
          (!assistantIds.includes(user.id) || user.id === assistant?.userId),
      )
      .map((user) => ({
        label:
          `${user.fName ?? ""} ${user.lName ?? ""}`.trim() || user.userName,
        value: user.id,
      })) ?? [];

  const handleSubmit = () => {
    const data = {
      courseId: CourseId,
      userId: selectedUserId,
    };
    if (isEdit) data.id = assistant.id;

    saveAssistant(data);
  };

  return (
    <Modal isOpen={open} toggle={toggle} centered>
      <ModalHeader toggle={toggle}>
        {isEdit ? "ویرایش دستیار" : "افزودن دستیار"}
      </ModalHeader>

      <ModalBody>
        <Label className="fw-bolder">انتخاب دستیار</Label>
        <Select
          theme={selectThemeColors}
          className="react-select"
          classNamePrefix="select"
          options={userOptions}
          value={userOptions.find((el) => el.value === selectedUserId) ?? null}
          onChange={(option) => setSelectedUserId(option.value)}
          isLoading={isPending}
          isDisabled={isSaving}
          placeholder="انتخاب کاربر..."
        />
      </ModalBody>

      <ModalFooter>
        <Button color="secondary" outline onClick={toggle} disabled={isSaving}>
          انصراف
        </Button>

        <Button
          color="primary"
          disabled={
            isSaving ||
            !selectedUserId ||
            (isEdit && selectedUserId === assistant.userId)
          }
          onClick={handleSubmit}
        >
          {isSaving
            ? "در حال ذخیره..."
            : isEdit
            ? "ذخیره تغییرات"
            : "افزودن دستیار"}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default AssistantModal;
