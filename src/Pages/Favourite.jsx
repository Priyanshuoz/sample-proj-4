import React from "react";

const Favourite = () => {
  return (
    <div className="p-8 w-full box-border">
      <div className="text-center bg-white/5 rounded-xl my-8 mx-auto max-w-[600px] py-16 px-8">
        <h2 className="mb-4 text-[2rem] text-[#e50914]">
          No Favorite Movies Yet
        </h2>
        <p className="text-[#999] text-xl leading-[1.6]">
          Start adding movies to your favorites and they will appear here!
        </p>
      </div>
    </div>
  );
};

export default Favourite;
