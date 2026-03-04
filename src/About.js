 import React from "react";

function About() {
  function showEnthusiasm() {
    document.getElementById("about-message").innerText =
      "Hello from React! I love this page!";

    const heading = document.getElementById("about-heading");
    heading.style.backgroundColor = "#00f2ff";
    heading.style.color = "black";
  }

  return (
    <div className="main-container">
      <div className="card p-4 mb-4">
        <h1 id="about-heading">This is the About Page</h1>

        <p id="about-message">
          Click the button to see my enthusiasm!
        </p>

        <button className="btn btn-primary" onClick={showEnthusiasm}>
          Show Enthusiasm
        </button>
      </div>
    </div>
  );
}

export default About;