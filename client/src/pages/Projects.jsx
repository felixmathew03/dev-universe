import { useEffect, useState } from "react";
import api from "../services/api";
import posthog from '../posthog';
import { logError } from "../utils/logError";

export default function Projects() {

  const [projects, setProjects] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    githubLink: "",
    liveLink: "",
    techStack: "",
  });

  const [image, setImage] = useState(null);

  const token = localStorage.getItem("token");


  // FETCH PROJECTS
  const fetchProjects = async () => {
    try {

      const res = await api.get(
        "/projects",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProjects(res.data);

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "projects/fetch"
      });
    }
  };


  // CREATE PROJECT
  const createProject = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("githubLink", formData.githubLink);
      data.append("liveLink", formData.liveLink);
      data.append("techStack", formData.techStack);

      if (image) {
        data.append("image", image);
      }

      await api.post(
        "/projects",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type":
              "multipart/form-data",
          },
        }
      );
      posthog.capture(
        "project_created",
        {
          title: formData.title,
        }
      );

      setFormData({
        title: "",
        description: "",
        githubLink: "",
        liveLink: "",
        techStack: "",
      });

      setImage(null);

      fetchProjects();

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "projects/add",
        project: formData.title,
      });
    }
  };


  // DELETE PROJECT
  const deleteProject = async (id,title) => {
    try {

      await api.delete(
        `/projects/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchProjects();

    } catch (error) {
      console.log(error);
      logError(error, {
        section: "projects/delete",
        project:title
      });
    }
  };


  useEffect(() => {
    fetchProjects();
  }, []);

console.log(projects)
  return (
    <div className="space-y-10">

      {/* FORM */}
      <form
        onSubmit={createProject}
        className="bg-[#111827] p-6 rounded-3xl border border-gray-800 space-y-5"
      >

        <h2 className="text-2xl font-bold">
          Add New Project
        </h2>


        <input
          type="text"
          placeholder="Project title"
          value={formData.title}
          onChange={(e) =>
            setFormData({
              ...formData,
              title: e.target.value,
            })
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl outline-none"
        />


        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value,
            })
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl outline-none h-32"
        />


        <input
          type="text"
          placeholder="GitHub Link"
          value={formData.githubLink}
          onChange={(e) =>
            setFormData({
              ...formData,
              githubLink: e.target.value,
            })
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl outline-none"
        />


        <input
          type="text"
          placeholder="Live Demo Link"
          value={formData.liveLink}
          onChange={(e) =>
            setFormData({
              ...formData,
              liveLink: e.target.value,
            })
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl outline-none"
        />


        <input
          type="text"
          placeholder="Tech Stack (comma separated)"
          value={formData.techStack}
          onChange={(e) =>
            setFormData({
              ...formData,
              techStack: e.target.value,
            })
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl outline-none"
        />


        <input
          type="file"
          onChange={(e) =>
            setImage(e.target.files[0])
          }
          className="w-full bg-[#1f2937] px-4 py-3 rounded-xl"
        />


        <button
          type="submit"
          className="bg-indigo-600 px-6 py-3 rounded-xl hover:bg-indigo-700"
        >
          Create Project
        </button>

      </form>


      {/* PROJECTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

        {projects.map((project) => (

          <div
            key={project._id}
            className="bg-[#111827] border border-gray-800 rounded-3xl overflow-hidden"
          >

            {project.image && (
              <img
                src={`http://localhost:3000/uploads/${project.image}`}
                alt={project.title}
                className="w-full h-52 object-cover"
              />
            )}


            <div className="p-6">

              <h2 className="text-2xl font-bold">
                {project.title}
              </h2>

              <p className="text-gray-400 mt-3">
                {project.description}
              </p>


              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mt-4">

                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-indigo-600/20 text-indigo-400 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}

              </div>


              {/* LINKS */}
              <div className="flex gap-4 mt-6">

                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    className="bg-gray-700 px-4 py-2 rounded-xl"
                  >
                    GitHub
                  </a>
                )}

                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    className="bg-indigo-600 px-4 py-2 rounded-xl"
                  >
                    Live Demo
                  </a>
                )}

              </div>


              {/* DELETE */}
              <button
                onClick={() =>
                  deleteProject(project._id,project.title)
                }
                className="mt-6 bg-red-600 px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}