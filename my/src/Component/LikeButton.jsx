import { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      className="like-btn"
      onClick={() => setLiked(!liked)}
    >
      {liked ? "red" : "white"}
    </button>
  );
}

export default LikeButton;

  