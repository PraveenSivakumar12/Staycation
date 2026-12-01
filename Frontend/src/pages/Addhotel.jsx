import { useNavigate } from "react-router-dom";
import { Helmet } from "@dr.pogodin/react-helmet";
import HotelForm from "../ReuseComponent/HotelForm";

function AddHotelPage() {
  const navigate = useNavigate();

  return (
    <div>
      <Helmet>
        <title>Add New Hotel | Staycation</title>
        <meta
          name="description"
          content="List a new hotel on Staycation with photo upload, pricing, description, and coordinates."
        />
      </Helmet>

      <HotelForm
        isModal={false}
        onSuccess={() => {
          navigate("/");
        }}
      />
    </div>
  );
}

export default AddHotelPage;
