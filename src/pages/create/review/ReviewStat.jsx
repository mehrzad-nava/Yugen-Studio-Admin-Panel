const ReviewStat = ({ labelText, value, icon: Icon }) => {
  return (
    <div className="d-flex flex-column gap-50 py-1 align-items-center">
      {Icon && (
        <div className="p-75 bg-light-primary rounded">
          <Icon size={22} />
        </div>
      )}

      <h5 className="mb-0 mt-25">
        {value === "" || value == null ? "—" : value}
      </h5>

      <small className="text-muted">{labelText}</small>
    </div>
  );
};

export default ReviewStat;
