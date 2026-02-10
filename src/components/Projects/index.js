/* eslint-disable eqeqeq */
import React, { useState } from "react";
import {
  Container,
  Wrapper,
  Title,
  Desc,
  CardContainer,
  ToggleButtonGroup,
  ToggleButton,
  Divider,
} from "./ProjectsStyle";
import ProjectCard from "../Cards/ProjectCards";
import { projects } from "../../data/constants";

const Projects = ({ openModal, setOpenModal }) => {
  const [toggle, setToggle] = useState("all");

  // Filter Logic
  const filteredProjects =
    toggle === "all"
      ? projects
      : projects.filter((item) =>
          item.category.includes(toggle)
        );

  return (
    <Container id="projects">
      <Wrapper>
        <Title>Projects</Title>

        <Desc>
          I have worked on a variety of projects including web applications, Android apps, and Flutter-based mobile applications.
My projects focus on building user-friendly interfaces with efficient performance and modern technologies.
I enjoy developing practical solutions that solve real-world problems and enhance user experience.
        </Desc>

        <ToggleButtonGroup>
          <ToggleButton
            active={toggle === "all"}
            onClick={() => setToggle("all")}
          >
            All
          </ToggleButton>

          <Divider />

          <ToggleButton
            active={toggle === "web app"}
            onClick={() => setToggle("web app")}
          >
            WEB APP'S
          </ToggleButton>

          <Divider />

          <ToggleButton
            active={toggle === "flutter app"}
            onClick={() => setToggle("flutter app")}
          >
            FLUTTER APP'S
          </ToggleButton>

          <Divider />

          <ToggleButton
            active={toggle === "android app"}
            onClick={() => setToggle("android app")}
          >
            ANDROID APP'S
          </ToggleButton>
        </ToggleButtonGroup>

        <CardContainer>
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              openModal={openModal}
              setOpenModal={setOpenModal}
            />
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  );
};

export default Projects;