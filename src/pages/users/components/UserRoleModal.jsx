import { useState } from "react";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Label,
} from "reactstrap";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeUserRole } from "../../../core/services/users/users.service";
import toast from "react-hot-toast";

const UserRoleModal = ({ open, toggle, user, roleOptions }) => {
  const queryClient = useQueryClient();
  const { mutate: changeRole, isPending } = useMutation({
    mutationFn: changeUserRole,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "نقش کاربر تغییر کرد");
      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
      await queryClient.invalidateQueries({
        queryKey: ["users"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "تغییر نقش ناموفق بود");
    },
  });

  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleChange = (enable) => {
    changeRole({
      enable,
      roleId: selectedRole.value,
      userId: user.id,
    });
  };

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      onClosed={() => setSelectedRole(null)}
    >
      <ModalHeader toggle={toggle}>مدیریت دسترسی</ModalHeader>

      <ModalBody>
        <Label className="fw-bolder">نقش</Label>
        <Select
          theme={selectThemeColors}
          className="react-select"
          classNamePrefix="select"
          options={roleOptions}
          value={selectedRole}
          onChange={setSelectedRole}
          placeholder="انتخاب نقش..."
        />
      </ModalBody>

      <ModalFooter>
        <Button
          color="success"
          outline
          disabled={!selectedRole || isPending}
          onClick={() => handleRoleChange(true)}
        >
          افزودن نقش
        </Button>
        <Button
          color="danger"
          outline
          disabled={!selectedRole || isPending}
          onClick={() => handleRoleChange(false)}
        >
          گرفتن نقش
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default UserRoleModal;
