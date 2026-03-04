 import React from "react";

function Contact() {
  function showEnthusiasm() {
    document.getElementById("contact-message").innerText =
      "Hello from React! I love this page!";

    const heading = document.getElementById("contact-heading");
    heading.style.backgroundColor = "#00f2ff";
    heading.style.color = "black";
  }

  return (
    <div className="main-container">
      <div className="card p-4 mb-4">
        <h1 id="contact-heading">This is the Contact Page</h1>

        <p id="contact-message">
          Click the button to see my enthusiasm!
        </p>

        <button className="btn btn-primary" onClick={showEnthusiasm}>
          Show Enthusiasm
        </button>
      </div>
    </div>
  );
}

export default Contact;