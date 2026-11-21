import { AlertTriangle, RefreshCw } from "react-feather";
import { Card, CardBody, Button } from "reactstrap";
import { useTranslation } from "react-i18next";

const ChartError = ({ text, onRetry }) => {
  const { t } = useTranslation();

  return (
    <Card>
      <CardBody
        className="d-flex flex-column align-items-center justify-content-center text-center"
        style={{ minHeight: 350 }}
      >
        <div className="bg-light-danger text-danger rounded-circle p-1 mb-2">
          <AlertTriangle size={28} />
        </div>
        <h4 className="text-danger mb-1">{t("Error fetching data")}</h4>
        <p className="text-muted mb-2">{text}</p>
        {onRetry && (
          <Button color="danger" outline size="sm" onClick={() => onRetry()}>
            <RefreshCw size={14} className="me-50" />
            {t("Retry")}
          </Button>
        )}
      </CardBody>
    </Card>
  );
};

export default ChartError;
