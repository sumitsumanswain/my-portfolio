import amazonClone from "../../assets/images/Amazone-clone.png";
import calculator from "../../assets/images/calculator.png";
import chatBot from "../../assets/images/chat-bot-clone.png";
import rockPaperScissors from "../../assets/images/Rock Paper Scissors Dashboard.png";
import youtubeClone from "../../assets/images/youtube-clone.png";
import "./ProjectCarousel.css";

const defaultProjects = [
  { title: "Amazon clone", image: amazonClone },
  { title: "Calculator", image: calculator },
  { title: "AI chat bot", image: chatBot },
  { title: "Rock paper scissors", image: rockPaperScissors },
  { title: "YouTube clone", image: youtubeClone },
];

export default function ProjectCarousel({ projects = defaultProjects }) {
  const scrollingProjects = [...projects, ...projects];

  return (
    <section className="project-carousel" aria-label="Featured projects">
      <div className="project-carousel__callout" aria-hidden="true">
        <span>Project Overview</span>
        <span className="project-carousel__callout-arrow">→</span>
      </div>

      <div className="project-carousel__viewport">
        <div className="project-carousel__track">
          {scrollingProjects.map((project, index) => (
            <article
              className="project-carousel__card"
              key={`${project.title}-${index}`}
            >
              <img src={project.image} alt={`${project.title} preview`} />
              <span>{project.title}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
