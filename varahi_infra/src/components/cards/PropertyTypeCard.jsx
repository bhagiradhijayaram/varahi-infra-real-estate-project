import { GoArrowRight } from "react-icons/go";

const PropertyTypeCard = ({ propertiesInfo }) => {
  const { type, description, image } = propertiesInfo;
  return (
    <li className="flex flex-col rounded-lg h-full text-black shadow-md overflow-hidden">
      <div className="bg-[#8BAE66]">
        <img
          src={image}
          alt={type}
          className="w-full h-48 object-contain rounded-t-lg transform transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="flex flex-col justify-between flex-1 py-4 px-4 space-y-4">
        <div>
          <h3 className="text-2xl font-semibold">{type}</h3>
          <p className="text-gray-700 mt-2 flex items-center">
            {description}
            <GoArrowRight className="ml-2 inline-block" />
          </p>
        </div>
      </div>
    </li>
  );
};

export default PropertyTypeCard;
