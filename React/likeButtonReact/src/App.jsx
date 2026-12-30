import { useState } from 'react';

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <div>
    <button onClick={() => setLiked(!liked)}>
      {liked ? '❤️' : '🤍'} {liked ? 1001 : 1000}
    </button>
    {/* <button onClick={() => setLiked(!liked)}>
      {liked ? '😊' : '☹'} {liked ? 1001 : 1000}
    </button> */}
    </div>
  );
}