import React from "react";
import "./WorkExperience.css";
import { workExperience } from "../../portfolio/portfolio";

const WorkExperience = () => {
  return (
    <section className="section work-experience reveal" id="work-experience">
      <h2 className="section__title">Work Experience</h2>
      <div className="work-experience__list">
        {workExperience.map((job, index) => (
          <div key={index} className="work-experience__item">
            <div className="work-experience__head">
              <div>
                <h3>{job.jobTitle}</h3>
                <h4>{job.company}</h4>
              </div>
              <p className="work-experience__duration">{job.duration}</p>
            </div>

            {Array.isArray(job.description) ? (
              <ul>
                {job.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            ) : (
              <p className="work-experience__summary">{job.description}</p>
            )}

            {job.stack && (
              <ul className="stack-row">
                {job.stack.map((item) => (
                  <li className="stack-chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
