const ProductMediaUpload = ({ onImagesChange, onVideosChange }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-xs font-medium text-[#b8afa2] mb-1">
          Images (max 5)
        </label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => onImagesChange(e.target.files)}
          className="text-xs w-full text-[#c8bfb0] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-white/10 file:text-[#f5f0e6] hover:file:bg-white/20"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-[#b8afa2] mb-1">
          Videos (max 2, optional)
        </label>
        <input
          type="file"
          multiple
          accept="video/*"
          onChange={(e) => onVideosChange(e.target.files)}
          className="text-xs w-full text-[#c8bfb0] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-white/10 file:text-[#f5f0e6] hover:file:bg-white/20"
        />
      </div>
    </div>
  );
};

export default ProductMediaUpload;
