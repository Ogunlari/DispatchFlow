import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHeader from "../../../components/layout/PageHeader.jsx";
import Loader from "../../../components/shared/Loader.jsx";
import FormError from "../../../components/shared/FormError.jsx";
import RiderProfile from "../components/RiderProfile.jsx";
import RiderAvailability from "../components/RiderAvailability.jsx";
import { ridersApi } from "../ridersApi.js";
import { getErrorMessage } from "../../../lib/axios.js";

export default function RiderDetailsPage() {
  const { id } = useParams();
  const [rider, setRider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const data = await ridersApi.get(id);
      setRider(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleToggle = async (isAvailable) => {
    try {
      setUpdating(true);
      const updated = await ridersApi.setAvailability(id, isAvailable);
      setRider((prev) => ({ ...prev, ...updated }));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <Loader label="Loading rider..." />;
  if (error) return <FormError error={error} />;
  if (!rider) return null;

  return (
    <>
      <PageHeader
        title={rider.user?.name}
        subtitle={rider.user?.email}
        actions={
          <>
            <Link to="/riders" className="btn btn-secondary btn-md">
              Back to riders
            </Link>
            <RiderAvailability
              isAvailable={rider.isAvailable}
              onToggle={handleToggle}
              loading={updating}
            />
          </>
        }
      />
      <RiderProfile rider={rider} />
    </>
  );
}
