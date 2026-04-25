const TeamCard = ({ teamInfo }) => {
  const { name, designation, image, bio } = teamInfo;

  return (
    <div className="bg-white flex flex-col items-center text-center hover:scale-101 transition-transform duration-300">
      <img
        src={image}
        alt={name}
        className="w-full h-94 object-cover object-top xl:rounded-full block xl:hidden"
      />
      <div className="hidden xl:block">
        <img
          src={image}
          alt={name}
          className="w-full h-94 object-cover object-top xl:rounded-full"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="text-gray-600 mb-2">{designation}</p>
        <p className="text-gray-700 text-sm">{bio}</p>
      </div>
    </div>
  );
};

export default TeamCard;
