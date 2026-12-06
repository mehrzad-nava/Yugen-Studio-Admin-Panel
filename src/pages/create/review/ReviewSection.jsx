const ReviewSection = ({ title, icon: Icon, children }) => {
  return (
    <div className="border rounded p-2 h-100">
      <div className="text-primary gap-75 mb-1 d-flex align-items-center">
        {Icon && <Icon size={20} />}
        <h5 className="mb-0 text-primary">{title}</h5>
      </div>

      {children}
    </div>
  );
};

export default ReviewSection;
