import UserSkeleton from "./UserSkeleton";

const Loader = () => {
  return (
    <div className="loader">
      {/* <h3>Loading Page...</h3>
      <p>Please wait...</p> */}
      {[1, 2, 3, 4, 5].map((item) => (
          <UserSkeleton key={item} />
        ))}
    </div>
  );
};

export default Loader;