import { GoArrowRight } from "react-icons/go";

const PropertyCard = ({ propertiesInfo }) => {
  const { propertyName, description, image } = propertiesInfo;
  return (
    <li className="flex flex-col rounded-lg h-full text-black">
      <img
        src={image}
        alt={propertyName}
        className="w-full h-56 object-cover rounded-t-lg transform transition-transform duration-300 hover:scale-101"
      />

      <div className="flex flex-col justify-between flex-1 py-4 px-1 space-y-4">
        <div>
          <h3 className="text-3xl font-semibold ">{propertyName}</h3>
          <p className="text-gray-700 mt-2">
            {description}
            <GoArrowRight className="inline-block ml-2" />
          </p>
        </div>
      </div>
    </li>
  );
};
export default PropertyCard;
