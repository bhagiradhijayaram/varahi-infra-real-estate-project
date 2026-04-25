import { FaStar } from "react-icons/fa";

const ClientCard = ({ clientReviews }) => {
  const { description, profileImage, name, designation, rating } =
    clientReviews;
  return (
    <>
      <div className="bg-white rounded shadow-lg px-6 py-12 flex flex-col justify-between text-black space-y-6 border border-gray-200">
        {/* <div className="flex gap-1 mb-6">
          <img
            src="https://res.cloudinary.com/dasvdkncm/image/upload/v1759331786/WhatsApp_Image_2025-09-12_at_19.09.20_22990ce3_fvkotr-removebg-preview_uwnthx.png"
            alt="company logo"
            className="h-8 w-8"
          />
          <h1 className="text-lg font-semibold">ProjxClub</h1>
        </div> */}

        <div className="flex items-center gap-2">
          {[...Array(rating)].map((_, i) => (
            <FaStar key={i} color="#FFD93D" size={20} />
          ))}
        </div>

        {/* Description */}
        <p className="mb-6 max-w-xl">{description}</p>

        {/* Profile */}
        <div className="flex items-center mb-4">
          <img
            src={profileImage}
            alt={name}
            className="h-12 w-12 rounded-full object-cover mr-4"
          />
          <div>
            <h4 className="font-semibold">{name}</h4>
            <p className="text-sm text-gray-500">{designation}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientCard;
