using Hotel.Modules.RoomImageModule.DTOs;

namespace Hotel.Modules.RoomImageModule.Domain
{
    public interface IRoomImageRepository
    {
        Task<GetRoomImagesResponse> GetImagesByRoomId(int roomId);
        Task<AddRoomImageResponse> AddImage(AddRoomImageRequest request);
        Task<DeleteRoomImageResponse> DeleteImage(int imageId);
    }
}
