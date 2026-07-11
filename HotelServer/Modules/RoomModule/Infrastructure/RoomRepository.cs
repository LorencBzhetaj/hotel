using Microsoft.EntityFrameworkCore;
using Hotel.DataLayer;
using Hotel.Modules.RoomModule.Domain;
using Hotel.Modules.RoomModule.DTOs;

namespace Hotel.Modules.RoomModule.Infrastructure
{
    public class RoomRepository : IRoomRepository
    {
        private readonly ApplicationDbContext _context;
        public RoomRepository(ApplicationDbContext context) => _context = context;

        public async Task<GetRoomsResponse> GetRooms()
        {
            try
            {
                var rooms = await _context.Rooms.AsNoTracking().ToListAsync();
                return new GetRoomsResponse { Success = true, Message = "Rooms retrieved.", Rooms = rooms };
            }
            catch { return new GetRoomsResponse { Success = false, Message = "Failed to retrieve rooms." }; }
        }

        public async Task<GetRoomByIdResponse> GetRoomById(int roomId)
        {
            try
            {
                var room = await _context.Rooms.AsNoTracking().FirstOrDefaultAsync(r => r.Id == roomId);
                if (room == null)
                    return new GetRoomByIdResponse { Success = false, Message = "Room not found." };
                return new GetRoomByIdResponse { Success = true, Message = "Room retrieved.", Room = room };
            }
            catch { return new GetRoomByIdResponse { Success = false, Message = "Failed to retrieve room." }; }
        }

        public async Task<CreateRoomResponse> CreateRoom(CreateRoomRequest request)
        {
            try
            {
                _context.Rooms.Add(new Room
                {
                    Name          = request.Name,
                    Description   = request.Description,
                    RoomType      = request.RoomType,
                    PricePerNight = request.PricePerNight,
                    MaxGuests     = request.MaxGuests,
                    ImageUrl      = request.ImageUrl,
                    IsAvailable   = request.IsAvailable,
                });
                await _context.SaveChangesAsync();
                return new CreateRoomResponse { Success = true, Message = "Room created." };
            }
            catch { return new CreateRoomResponse { Success = false, Message = "Failed to create room." }; }
        }

        public async Task<EditRoomResponse> EditRoom(Room request)
        {
            try
            {
                var room = await _context.Rooms.FirstOrDefaultAsync(r => r.Id == request.Id);
                if (room == null) return new EditRoomResponse { Success = false, Message = "Room not found." };

                if (!string.IsNullOrEmpty(request.Name))        room.Name          = request.Name;
                if (!string.IsNullOrEmpty(request.Description)) room.Description   = request.Description;
                if (!string.IsNullOrEmpty(request.RoomType))    room.RoomType      = request.RoomType;
                if (request.PricePerNight > 0)                  room.PricePerNight = request.PricePerNight;
                if (request.MaxGuests > 0)                      room.MaxGuests     = request.MaxGuests;
                if (!string.IsNullOrEmpty(request.ImageUrl))    room.ImageUrl      = request.ImageUrl;
                room.IsAvailable = request.IsAvailable;

                await _context.SaveChangesAsync();
                return new EditRoomResponse { Success = true, Message = "Room updated." };
            }
            catch { return new EditRoomResponse { Success = false, Message = "Failed to update room." }; }
        }

        public async Task<DeleteRoomResponse> DeleteRoom(int roomId)
        {
            try
            {
                var room = await _context.Rooms.FirstOrDefaultAsync(r => r.Id == roomId);
                if (room == null) return new DeleteRoomResponse { Success = false, Message = "Room not found." };
                _context.Rooms.Remove(room);
                await _context.SaveChangesAsync();
                return new DeleteRoomResponse { Success = true, Message = "Room deleted." };
            }
            catch { return new DeleteRoomResponse { Success = false, Message = "Failed to delete room." }; }
        }
    }
}
