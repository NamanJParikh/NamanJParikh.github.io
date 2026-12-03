async function loadResumePreview(preview) {
  const status = preview.querySelector("[data-preview-status]");

  try {
    const response = await fetch("resume.html");
    if (!response.ok) {
      throw new Error(`Resume page request failed with status ${response.status}.`);
    }

    const resumeDocument = new DOMParser().parseFromString(await response.text(), "text/html");
    const firstExperience = resumeDocument.querySelector(
      "[data-resume-experience] .timeline-entry"
    );
    if (!firstExperience) {
      throw new Error("No experience entry was found on the resume page.");
    }
    if (!status) {
      throw new Error("The homepage experience preview status element is missing.");
    }

    status.replaceWith(firstExperience.cloneNode(true));
  } catch (error) {
    console.error("Unable to load the resume experience preview.", error);
    if (status) {
      status.textContent = "The experience preview is unavailable. View the full resume.";
    }
  } finally {
    preview.setAttribute("aria-busy", "false");
  }
}

const resumePreview = document.querySelector("[data-resume-preview]");
if (resumePreview) {
  loadResumePreview(resumePreview);
}

async function loadSelectedProjects(preview) {
  const status = preview.querySelector("[data-project-preview-status]");

  try {
    const response = await fetch("projects.html");
    if (!response.ok) {
      throw new Error(`Projects page request failed with status ${response.status}.`);
    }

    const projectsDocument = new DOMParser().parseFromString(await response.text(), "text/html");
    const selectedProjects = projectsDocument.querySelectorAll(
      '.project-card[data-labels~="selected"]'
    );
    if (selectedProjects.length === 0) {
      throw new Error('No projects are labeled "selected" on the projects page.');
    }
    if (!status) {
      throw new Error("The homepage selected-projects status element is missing.");
    }

    status.replaceWith(...Array.from(selectedProjects, project => project.cloneNode(true)));
  } catch (error) {
    console.error("Unable to load selected projects for the homepage.", error);
    if (status) {
      status.textContent = "Selected projects are unavailable. View all projects.";
    }
  } finally {
    preview.setAttribute("aria-busy", "false");
  }
}

const selectedProjectsPreview = document.querySelector("[data-project-preview]");
if (selectedProjectsPreview) {
  loadSelectedProjects(selectedProjectsPreview);
}
