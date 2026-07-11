using Hotel.Modules.RoomImageModule.DTOs;

namespace Hotel.Modules.RoomImageModule.Application.Interfaces
{
    public interface IRoomImageService
    {
        Task<GetRoomImagesResponse> GetImagesByRoomId(int roomId);
        Task<AddRoomImageResponse> AddImage(AddRoomImageRequest request);
        Task<DeleteRoomImageResponse> DeleteImage(int imageId);
    }
}
