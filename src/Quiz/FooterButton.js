import { useState, useEffect } from "react";

function FooterButton({ onSubmit, onNext, reset }) {
  const [submitted, setSubmitted] = useState(false);

  function handleClick() {
    // click submit
    if (!submitted) {
      onSubmit();
      setSubmitted(true);
    } else {
      // next button
      onNext();
      setSubmitted(false);
    }
  }

  useEffect(() => {
    setSubmitted(false);
  }, [reset]);

  return <button onClick={handleClick}>{submitted ? "Next" : "Submit"}</button>;
}

export default FooterButton;
