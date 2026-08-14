import React, {useContext} from "react";
import "./OpenSourceContributions.scss";
import {openSourceContributions} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function OpenSourceContributions() {
  function openUrlInNewTab(url) {
    if (!url) {
      return;
    }
    var win = window.open(url, "_blank");
    win.focus();
  }

  const {isDark} = useContext(StyleContext);
  if (!openSourceContributions.display) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="contributions">
        <div>
          <h1 className="skills-heading">{openSourceContributions.title}</h1>
          <p
            className={
              isDark
                ? "dark-mode contribution-subtitle"
                : "subTitle contribution-subtitle"
            }
          >
            {openSourceContributions.subtitle}
          </p>

          <div className="contributions-container">
            {openSourceContributions.contributions.map((contribution, i) => {
              return (
                <div
                  key={i}
                  className={
                    isDark
                      ? "dark-mode contribution-card contribution-card-dark"
                      : "contribution-card contribution-card-light"
                  }
                  onClick={() => openUrlInNewTab(contribution.url)}
                >
                  <div className="contribution-header">
                    <span
                      className={
                        isDark
                          ? "dark-mode contribution-repo"
                          : "contribution-repo"
                      }
                      onClick={event => {
                        event.stopPropagation();
                        openUrlInNewTab(contribution.repoUrl);
                      }}
                    >
                      {contribution.repo}
                    </span>
                    <span
                      className={
                        contribution.status === "Merged"
                          ? "contribution-status contribution-status-merged"
                          : "contribution-status contribution-status-open"
                      }
                    >
                      {contribution.status}
                    </span>
                  </div>
                  <h5
                    className={
                      isDark
                        ? "dark-mode contribution-title"
                        : "contribution-title"
                    }
                  >
                    {contribution.title}
                  </h5>
                  <p
                    className={
                      isDark
                        ? "dark-mode contribution-desc"
                        : "contribution-desc"
                    }
                  >
                    {contribution.description}
                  </p>
                  <p className="contribution-date">{contribution.date}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
