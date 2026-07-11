using Microsoft.EntityFrameworkCore;
using Hotel.DataLayer;
using Hotel.Modules.RoomImageModule.Domain;
using Hotel.Modules.RoomImageModule.DTOs;

namespace Hotel.Modules.RoomImageModule.Infrastructure
{
    public class RoomImageRepository : IRoomImageRepository
    {
        private readonly ApplicationDbContext _context;

        public RoomImageRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<GetRoomImagesResponse> GetImagesByRoomId(int roomId)
        {
            try
            {
                var images = await _context.RoomImages.Where(i => i.RoomId == roomId).ToListAsync();
                return new GetRoomImagesResponse { Success = true, Images = images, Message = "Images retrieved" };
            }
            catch (Exception)
            {
                return new GetRoomImagesResponse { Success = false, Message = "An error occurred while retrieving images.", Images = new() };
            }
        }

        public async Task<AddRoomImageResponse> AddImage(AddRoomImageRequest request)
        {
            try
            {
                var image = new RoomImage { RoomId = request.RoomId, ImageUrl = request.ImageUrl };
                _context.RoomImages.Add(image);
                await _context.SaveChangesAsync();
                return new AddRoomImageResponse { Success = true, Message = "Image added" };
            }
            catch (Exception)
            {
                return new AddRoomImageResponse { Success = false, Message = "An error occurred while adding the image. Please try again." };
            }
        }

        public async Task<DeleteRoomImageResponse> DeleteImage(int imageId)
        {
            try
            {
                var image = await _context.RoomImages.FindAsync(imageId);
                if (image == null) return new DeleteRoomImageResponse { Success = false, Message = "Image not found" };
                _context.RoomImages.Remove(image);
                await _context.SaveChangesAsync();
                return new DeleteRoomImageResponse { Success = true, Message = "Image deleted" };
            }
            catch (Exception)
            {
                return new DeleteRoomImageResponse { Success = false, Message = "An error occurred while deleting the image. Please try again." };
            }
        }
    }
}
