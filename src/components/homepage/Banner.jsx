import bookImg from '../../../assets/bookImg.png'
const Banner = () => {
  return (
    <div>
      <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-8 max-w-screen-2xl mx-auto px-6">
        
        <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
          
          <img
            src={bookImg}
            className="max-w-sm rounded-lg shadow-2xl"
          />

          <div>
            <h1 className="text-5xl font-bold">
              Books to freshen up <br /> your bookshelf
            </h1>

            

            <button className="btn btn-accent mt-4 text-white">
              View The List
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Banner;