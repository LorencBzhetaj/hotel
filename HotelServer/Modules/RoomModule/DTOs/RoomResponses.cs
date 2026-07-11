namespace Hotel.Modules.RoomModule.DTOs
{
    public class CreateRoomResponse  { public bool Success { get; set; } public string Message { get; set; } = string.Empty; }
    public class EditRoomResponse    { public bool Success { get; set; } public string Message { get; set; } = string.Empty; }
    public class DeleteRoomResponse  { public bool Success { get; set; } public string Message { get; set; } = string.Empty; }

    public class GetRoomsResponse
    {
        public string Message { get; set; } = string.Empty;
        public bool Success { get; set; }
        public List<Room> Rooms { get; set; } = new();
    }

    public class GetRoomByIdResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public Room? Room { get; set; }
    }
}
