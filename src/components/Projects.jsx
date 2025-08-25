import { useState } from "react";
import lms from "../assets/LMS.png";
import InstaVibe from "../assets/Instavibe.png";
import VidHive from "../assets/Vidhive.png";
import CodeFlow from "../assets/Codeflow.png";

export const projects = [
  {
    id: 0,
    title: "Learning Management System",
    description: `• Built an LMS with two roles: student and admin, ensuring smooth user authentication and authorization.
• Implemented a system where students can buy courses, and admins can create, manage, and sell courses
efficiently.
• Developed features to track students’ learning progress and provide admins with revenue analytics for
better decision-making.`,
    image: lms,
    tags: [
      "React JS",
      "Node JS",
      "Express",
      "MongoDB",
      "RTK Query",
      "ShadCN UI",
    ],
    github: "https://github.com/AmanKumar22811/LMS",
    webapp: "https://lms-ogwr.onrender.com/",
  },
  {
    id: 1,
    title: "InstaVibe",
    description: `• Developed a full-stack social media app with MERN stack, integrating real-time features using Socket.IO
for chat and live notifications.
• Built a consistent and elegant interface using ShadCN UI and seamlessly integrated media storage with
Cloudinary for handling image uploads.
• Implemented secure RESTful APIs with JWT-based authentication, managed application state using
Redux Toolkit, and optimized backend with MongoDB for high performance.`,
    image: InstaVibe,
    tags: [
      "React JS",
      "Node JS",
      "Express",
      "MongoDB",
      "Socket",
      "Tailwind CSS",
    ],
    github: "https://github.com/AmanKumar22811/InstaVibe",
    webapp: "https://instavibe-w9z6.onrender.com/",
  },
  {
    id: 2,
    title: "VidHive",
    description: `• Built a YouTube-inspired video platform with React, implementing dynamic features like dark/light
mode toggle, collapsible sidebar, and video search by category.
• Integrated a movable chatbot powered by the Gemini API to enhance user interaction.
• Developed real-time live comments and styled the interface using Tailwind CSS, effectively managing
state with Redux.`,
    image: VidHive,
    tags: ["React", "Redux", "Tailwind CSS", "Gemini API"],
    github: "https://github.com/AmanKumar22811/VidHive",
    webapp: "https://vidhive.onrender.com/",
  },
  {
    id: 3,
    title: "CodeFlow",
    description: `• Developed a code editor app with React using Monaco Editor that supports syntax highlighting formultiple programming languages like C++, Java, JavaScript, and Python.
• Implemented features to import and export code files, allowing users to save and load their work seamlessly.
• Added CRUD operations to manage files and folders, enabling users to create, read, update, and delete code files within the editor.`,
    image: CodeFlow,
    tags: ["React", "Monaco Editor", "Tailwind CSS"],
    github: "https://github.com/AmanKumar22811/Code-Flow",
    webapp: "https://code-flow.onrender.com/",
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="work"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-4 pt-4 line-clamp-3">
                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
          <div className="bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative">
            <div className="flex justify-end p-4">
              <button
                onClick={handleCloseModal}
                className="text-white text-3xl font-bold hover:text-purple-500 cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">
              <div className="w-full flex justify-center bg-gray-900 px-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="lg:w-full w-[95%] h-56 object-cover rounded-xl shadow-2xl"
                />
              </div>
              <div className="lg:p-8 p-6">
                <h3 className="lg:text-3xl font-bold text-white mb-4 text-md">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 mb-6 lg:text-base text-xs">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Code
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-purple-600 hover:bg-purple-800 text-white lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
