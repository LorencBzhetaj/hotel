using Hotel.Modules.RoomImageModule.Application.Interfaces;
using Hotel.Modules.RoomImageModule.Domain;
using Hotel.Modules.RoomImageModule.DTOs;

namespace Hotel.Modules.RoomImageModule.Application.Services
{
    public class RoomImageService : IRoomImageService
    {
        private readonly IRoomImageRepository _repository;

        public RoomImageService(IRoomImageRepository repository)
        {
            _repository = repository;
        }

        public Task<GetRoomImagesResponse> GetImagesByRoomId(int roomId) => _repository.GetImagesByRoomId(roomId);
        public Task<AddRoomImageResponse> AddImage(AddRoomImageRequest request) => _repository.AddImage(request);
        public Task<DeleteRoomImageResponse> DeleteImage(int imageId) => _repository.DeleteImage(imageId);
    }
}
