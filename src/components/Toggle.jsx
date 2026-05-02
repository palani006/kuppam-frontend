import { useState } from "react";
import StudentCard from "./StudentCard";

function Toggle() {
  const [value, setVlaue] = useState(false);
  const handletoggel = () => setVlaue(!value);

  return (
    <>
      <button onClick={handletoggel}>
        {value ? "Hide student" : "show student"}
      </button>
      {value && (
        <StudentCard
          name={"nikhil"}
          age={10}
          email={"nikhil@123"}
          city={"jammu"}
        ></StudentCard>
      )}
    </>
  );
}

export default Toggle;
