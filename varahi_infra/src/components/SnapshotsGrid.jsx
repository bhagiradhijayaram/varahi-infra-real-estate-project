const snapshots = [
  {
    id: 1,
    image: "https://varahiinfra.co.in/wp-content/uploads/2025/09/2-min-2.jpg",
  },
  {
    id: 2,
    image: "https://varahiinfra.co.in/wp-content/uploads/2025/09/3-min-2.jpg",
  },
  {
    id: 3,
    image: "https://varahiinfra.co.in/wp-content/uploads/2025/09/4-min-2.jpg",
  },
  {
    id: 4,
    image: "https://varahiinfra.co.in/wp-content/uploads/2025/09/1-min-2.jpg",
  },
];

const SnapshotsGrid = () => {
  return (
    <section className="w-full max-w-[1350px] mx-auto px-4 pt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {snapshots.map((item) => (
          <div
            key={item.id}
            className="relative overflow-hidden rounded-md shadow-md hover:shadow-lg transition-shadow duration-300 group"
          >
            <img
              src={item.image}
              alt={`Snapshot ${item.id}`}
              className="w-full h-60 object-cover transform transition-transform duration-500 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SnapshotsGrid;
