const ReviewField = ({ labelText, value }) => {
  return (
    <div className="gap-1 py-75 border-bottom d-flex justify-content-between align-items-center">
      <span className="text-muted">{labelText}</span>

      <span className="fw-bolder text-break">
        {value === "" || value == null ? "—" : value}
      </span>
    </div>
  );
};

export default ReviewField;
