export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-500 text-center">
      <h1 className="text-white text-3xl font-bold mb-8 drop-shadow-lg">
        Halaman Tidak Ditemukan
      </h1>
      
      <button
        className="relative px-8 py-3 text-sm font-semibold tracking-widest uppercase
                   text-gray-800 bg-white rounded-full shadow-lg
                   transition-all duration-300 ease-in-out
                   hover:bg-pink hover:text-gray hover:shadow-[0_8px_20px_rgba(46,229,157,0.5)]
                   active:scale-95 focus:outline-none"
      >
        Kembali
      </button>
    </div>
  );
}