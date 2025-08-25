export const education = [
  {
    id: 0,
    img: "https://www.abes.ac.in/assets/2.jpg",
    school: "ABES Engineering College, Ghaziabad",
    date: "Nov 2022 - July 2026",
    grade: "8.26 CGPA",
    desc: "I am pursuing my Bachelor's degree (B.Tech) in Computer Science and Engineering from ABES Engineering College, Ghaziabad. Throughout my academic journey, I have built a solid foundation in programming, problem-solving, and core computer science concepts. I have studied subjects such as Data Structures, Algorithms, Operating Systems, Database Management Systems, Computer Networks, Web Development, and Software Engineering. I have also been actively involved in coding practice, technical workshops, and project work, which have helped me enhance my practical skills and industry knowledge. My experience at ABES Engineering College has been pivotal in developing my technical expertise and preparing me for future professional challenges.",
    degree: "Bachelor of Technology - B.Tech, Computer Science and Engineering",
  },

  {
    id: 1,
    img: "https://images.uniapply.com/uploads/college/image/500/7067/webp/L_K_International_School_709_Building_2.webp",
    school: "L.K. International School, Ghaziabad",
    date: "Apr 2021 - June 2022",
    grade: "93.4%",
    desc: "I completed my class 12th education from L.K. International School, Ghaziabad, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM).",
    degree: "CBSE (XII) - PCM",
  },
  {
    id: 2,
    img: "https://content.jdmagicbox.com/v2/comp/ghaziabad/u5/011pxx11.xx11.190930131940.l3u5/catalogue/dolphin-public-school-senior-secondary-chipyana-khurd-ghaziabad-primary-schools-0pnnr92uj7.jpg",
    school: "Dolphin Public School, Ghaziabad",
    date: "Apr 2019 - Mar 2020",
    grade: "90.33%",
    desc: "I completed my class 10th education from Dolphin Public School, Ghaziabad, under the CBSE board",
    degree: "CBSE (X)",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are
          the details of my academic background
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full"></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
          >
            {/* Content Section */}
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } sm:ml-44 sm:mr-44 ml-8 transform transition-transform duration-300 hover:scale-105`}
            >
              {/* Flex container for image and text */}
              <div className="flex items-center space-x-6">
                {/* School Logo/Image */}
                <div className="w-36 h-28 bg-white rounded-md overflow-hidden">
                  <img
                    src={`${edu.img}`}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Degree, School Name, and Date */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-xl font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <h4 className="text-md sm:text-sm text-gray-300">
                      {edu.school}
                    </h4>
                  </div>
                  {/* Date at the bottom */}
                  <p className="text-sm text-gray-500 mt-2">{edu.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400 font-bold">Grade: {edu.grade}</p>
              <p className="mt-4 text-gray-400">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
