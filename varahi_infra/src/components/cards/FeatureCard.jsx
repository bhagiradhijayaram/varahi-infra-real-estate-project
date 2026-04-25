import { IoLocationSharp } from "react-icons/io5";

const FeatureCard = ({ featuresInfo }) => {
  const { icon, title, description } = featuresInfo;

  return (
    <div className="flex flex-col space-y-4 p-6">
      <div className="h-12 w-12 rounded-full bg-blue-500 flex flex-col justify-center items-center text-white">
        <IoLocationSharp size={25} />
      </div>
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      <p className="text-gray-800">{description}</p>
    </div>
  );
};

export default FeatureCard;
