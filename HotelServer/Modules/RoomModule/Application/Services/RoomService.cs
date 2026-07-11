using Hotel.Modules.RoomModule.Application.Interfaces;
using Hotel.Modules.RoomModule.Domain;
using Hotel.Modules.RoomModule.DTOs;

namespace Hotel.Modules.RoomModule.Application.Services
{
    public class RoomService : IRoomService
    {
        private readonly IRoomRepository _repo;
        public RoomService(IRoomRepository repo) => _repo = repo;

        public Task<GetRoomsResponse>    GetRooms()                   => _repo.GetRooms();
        public Task<GetRoomByIdResponse> GetRoomById(int roomId)      => _repo.GetRoomById(roomId);
        public Task<CreateRoomResponse>  CreateRoom(CreateRoomRequest r) => _repo.CreateRoom(r);
        public Task<EditRoomResponse>    EditRoom(Room r)              => _repo.EditRoom(r);
        public Task<DeleteRoomResponse>  DeleteRoom(int id)            => _repo.DeleteRoom(id);
    }
}
