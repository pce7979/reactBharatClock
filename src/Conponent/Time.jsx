import { useEffect, useState } from "react";

let Onlytime = () => {
  let [Currenttime, Settime] = useState(new Date());

  useEffect(() => {
    let interval = setInterval(() => {
      Settime(new Date());
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <h2 className="text-success">
      🕒 Time :{Currenttime.toLocaleTimeString()}
    </h2>
  );
};
export default Onlytime;
