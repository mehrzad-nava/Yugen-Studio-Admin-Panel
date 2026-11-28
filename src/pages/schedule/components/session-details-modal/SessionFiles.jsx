import { useState } from "react";
import { Button, Spinner } from "reactstrap";
import { FileText, Link, ExternalLink, Trash2 } from "react-feather";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { deleteSessionFile } from "../../../../core/services/session/session.service";

const getFileInfo = (file) => {
  try {
    const url = new URL(file.fileAddress);
    const isUploadedFile = url.pathname.startsWith("/files/");
    return {
      name: isUploadedFile ? url.pathname.split("/").pop() : url.hostname,
      isUploadedFile,
      href: ["http:", "https:"].includes(url.protocol) ? url.href : null,
    };
  } catch {
    return {
      name: "فایل نامعتبر",
      isUploadedFile: false,
      href: null,
    };
  }
};

const SessionFiles = ({ sessionFiles = [], sessionId, canDelete = false }) => {
  const queryClient = useQueryClient();

  const [selectedFileId, setSelectedFileId] = useState(null);

  const {
    mutate: removeFile,
    isPending: isDeleting,
    variables: deletingFileId,
  } = useMutation({
    mutationFn: deleteSessionFile,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "فایل با موفقیت حذف شد");

      await queryClient.invalidateQueries({
        queryKey: ["sessions", "details", sessionId],
      });

      setSelectedFileId(null);
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "خطا در حذف فایل");
    },
  });

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-1">
        <h5 className="mb-0">فایل‌های جلسه</h5>

        <small className="text-muted">{sessionFiles.length} فایل</small>
      </div>

      {sessionFiles.length === 0 ? (
        <div className="border rounded text-center p-3 text-muted">
          <FileText size={36} className="mb-1" />

          <p className="mb-0">هنوز فایلی برای این جلسه ثبت نشده است.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-1">
          {sessionFiles.map((file) => {
            const { name, isUploadedFile, href } = getFileInfo(file);

            const isSelected = selectedFileId === file.id;

            const isRemoving = isDeleting && deletingFileId === file.id;

            return (
              <div key={file.id} className="border rounded p-1">
                <div className="d-flex align-items-center gap-1">
                  {isUploadedFile ? (
                    <FileText
                      size={26}
                      className="text-primary flex-shrink-0"
                    />
                  ) : (
                    <Link size={26} className="text-primary flex-shrink-0" />
                  )}

                  <div className="flex-grow-1 text-break align-items-center d-flex justify-content-between flex-row-reverse">
                    <div className="fw-bold" dir="ltr">
                      {name}
                    </div>

                    <small className="text-muted">
                      {file.insertDate
                        ? new Date(file.insertDate).toLocaleDateString("fa-IR")
                        : "—"}
                    </small>
                  </div>

                  {href && (
                    <Button
                      tag="a"
                      href={href}
                      target="_blank"
                      color="flat-primary"
                      className="btn-icon flex-shrink-0"
                      title="باز کردن فایل"
                    >
                      <ExternalLink size={18} />
                    </Button>
                  )}

                  {canDelete && (
                    <Button
                      type="button"
                      color="flat-danger"
                      className="btn-icon flex-shrink-0"
                      disabled={isDeleting}
                      onClick={() => setSelectedFileId(file.id)}
                      aria-label="حذف فایل"
                    >
                      {isRemoving ? (
                        <Spinner size="sm" />
                      ) : (
                        <Trash2 size={18} />
                      )}
                    </Button>
                  )}
                </div>

                {canDelete && isSelected && (
                  <div className="border-top pt-1 mt-1">
                    <p className="text-danger mb-1">
                      از حذف این فایل مطمئن هستید؟
                    </p>

                    <div className="d-flex gap-1">
                      <Button
                        size="sm"
                        color="danger"
                        disabled={isDeleting}
                        onClick={() => removeFile(file.id)}
                      >
                        {isRemoving && <Spinner size="sm" className="me-50" />}
                        حذف فایل
                      </Button>

                      <Button
                        size="sm"
                        color="secondary"
                        outline
                        disabled={isDeleting}
                        onClick={() => setSelectedFileId(null)}
                      >
                        انصراف
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SessionFiles;
