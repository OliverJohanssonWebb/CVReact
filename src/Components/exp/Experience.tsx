import ExperienceItem from "./ExperienceItem";
import { experiences } from "./ExperienceData";

const Experience = () => {
  return (
    <section className="mt-10">
      <h2 className="mb-6 text-3xl font-bold text-gray-900">
        Experience
      </h2>

      <div className="space-y-6">
        {experiences.map((experience) => (
          <ExperienceItem
            key={`${experience.company}-${experience.period}`}
            experience={experience}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;