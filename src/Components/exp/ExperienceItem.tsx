import type { Experience } from "../../Types/types";

type Props = {
  experience: Experience;
};

const ExperienceItem = ({ experience }: Props) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900">
            {experience.title}
          </h3>

          <p className="text-gray-600">
            {experience.company} · {experience.location}
          </p>
        </div>

        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
          {experience.period}
        </span>
      </div>

      <p className="mt-4 text-gray-700 leading-relaxed">
        {experience.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {experience.skills?.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ExperienceItem;