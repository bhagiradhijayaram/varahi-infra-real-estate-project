import { Link } from "react-router-dom";

const ProjectsMenu = ({ projectsMenu }) => {
  console.log("project details:", projectsMenu);
  return (
    <section className="text-white absolute top-18 left-0 w-full p-5 shadow bg-white backdrop-blur-sm z-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {projectsMenu.map((project) => (
          <Link to={`/projects/${project.id}`}>
            <div key={project.id}>
              <img
                src={project.image}
                alt={project.title}
                className="h-50 w-full object-cover"
              />
              <div className="mt-5">
                <h3 className="font-semibold mb-3 text-lg text-black">
                  {project.title}
                </h3>
                <p className="text-black">{project.label}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProjectsMenu;
