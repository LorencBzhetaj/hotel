using Hotel.Modules.RoomModule.DTOs;

namespace Hotel.Modules.RoomModule.Application.Interfaces
{
    public interface IRoomService
    {
        Task<GetRoomsResponse>     GetRooms();
        Task<GetRoomByIdResponse>  GetRoomById(int roomId);
        Task<CreateRoomResponse>   CreateRoom(CreateRoomRequest request);
        Task<EditRoomResponse>     EditRoom(Room request);
        Task<DeleteRoomResponse>   DeleteRoom(int roomId);
    }
}
