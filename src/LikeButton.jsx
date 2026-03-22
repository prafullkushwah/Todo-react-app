import { useState } from "react";

export default function LikeButton() {

  const [isLiked, setIsLiked] = useState(false);

  const clicked = () => {
    setIsLiked(!isLiked);
  };

  return (
    <div>
      <p onClick={clicked}>
        <i
          className={isLiked ? "fa-solid fa-heart" : "fa-regular fa-heart"}
          style={{ fontSize: "30px", cursor: "pointer", color: isLiked ? "red" : "black" }}
        ></i>
      </p>
    </div>
  );
}